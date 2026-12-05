from django.shortcuts import render
from app.models import Register
from app.models import Contact
from django.http import JsonResponse
from django.http import HttpResponse
from django.contrib.auth import logout
from django.shortcuts import redirect
from django.contrib.auth.hashers import make_password, check_password
from .models import Product
import json
from django.shortcuts import render, redirect
from .models import CartItem, Orders
from django.contrib import messages
from decimal import Decimal
from django.core.mail import send_mail
from django.conf import settings

# Create your views here.

def index(request):

    category = request.GET.get("category")

    if category:
        products = Product.objects.filter(category=category)
    else:
        products = Product.objects.all()

    unique_products = []
    seen_names = set()

    for prod in products:

        if prod.pro_name not in seen_names:

            if prod.pro_img:
                image_name = str(prod.pro_img)

                if image_name.startswith("/static/"):
                    prod.image_url = image_name

                elif image_name.startswith("static/"):
                    prod.image_url = "/" + image_name

                elif image_name.startswith("images/"):
                    prod.image_url = "/static/" + image_name

                else:
                    prod.image_url = "/media/" + image_name

            else:
                prod.image_url = ""

            unique_products.append(prod)
            seen_names.add(prod.pro_name)

    return render(
        request,
        "index.html",
        {"products": unique_products}
    )

def register(request):
    return render(request, "register.html");

def login(request):
    if request.method == "POST":
        email = request.POST.get("email")
        password = request.POST.get("password")

        if user_found:
            request.session["user_email"] = email
            return redirect("home")

    return render(request, "login.html")

def contact(request):
    return render(request, "contact.html");

def cart(request):
    email = request.session.get("user_email")

    if not email:
        return redirect("login")

    products = CartItem.objects.filter(cart_email=email)

    return render(request, "cart.html", {
        "products": products
    })

def saveregister(request):
    if request.method == "POST":
        name = request.POST.get("name")
        email = request.POST.get("email")
        phone = request.POST.get("phone")
        password = request.POST.get("password")
        role = request.POST.get("role")

        if Register.objects.filter(reg_phone=phone).exists():
            return JsonResponse({
                "status": "already_registered",
                "message": "Phone already registered"
            })

        if Register.objects.filter(reg_email=email).exists():
            return JsonResponse({
                "status": "already_registered",
                "message": "Email already registered"
            })

        Register.objects.create(
            reg_name=name,
            reg_email=email,
            reg_phone=phone,
            reg_password=make_password(password),
            reg_role=role,
        )

        return JsonResponse({
            "status": "success",
            "message": "Registration successful"
        })

    return JsonResponse({
        "status": "error",
        "message": "Invalid request"
    })

def savelogin(request):
    if request.method == "POST":
        email = request.POST.get("email")
        password = request.POST.get("password")

        try:
            user = Register.objects.get(reg_email=email)

            if check_password(password, user.reg_password):
                request.session["user_id"] = user.reg_id
                request.session["user_email"] = user.reg_email
                request.session["user_role"] = user.reg_role
                return JsonResponse({
                    "status": "success",
                    "message": "Login successful",
                    "role": user.reg_role
                })

            else:
                return JsonResponse({
                    "status": "error",
                    "message": "Invalid email or password"
                })

        except Register.DoesNotExist:
            return JsonResponse({
                "status": "error",
                "message": "Invalid email or password"
            })

    return JsonResponse({
        "status": "error",
        "message": "Invalid request"
    })

def savecontact(request):
    Contact.objects.create(
        ct_name = request.POST["name"], 
        ct_email = request.POST["email"],  
        ct_phone = request.POST["phone"],
        ct_subject = request.POST["subject"],
        ct_message = request.POST["message"],
    );
    return HttpResponse(1);

def admin(request):
    return render(request, "admin.html");

def getcontactdetails(request):
    data = Contact.objects.filter().values()
    data = list(data)
    values = JsonResponse(data, safe = False)
    return values;

def updatecontactdetails(request):
    data = Contact.objects.filter(ct_id = request.POST["id1"]).update( 
        ct_name = request.POST["name1"], 
        ct_email = request.POST["email1"],  
        ct_phone = request.POST["phone1"],
        ct_subject = request.POST["subject1"],
        ct_message = request.POST["message1"],
    )
    return HttpResponse(1);

def deletecontactdetails(request):
    Contact.objects.filter(ct_id = request.POST["id2"]).delete()
    return HttpResponse(1);

def logout_view(request):
    request.session.flush()
    return redirect("login")

def userdetails(request):
    return render(request, "userdetails.html");

def getuserdetails(request):
    data = Register.objects.filter(reg_role = "user").values()
    data = list(data)
    values = JsonResponse(data, safe = False)
    return values;

def product(request):

    category = request.GET.get("category")

    if category:
        products = Product.objects.filter(category=category)
    else:
        products = Product.objects.all()

    unique_products = []
    seen_names = set()

    for prod in products:

        if prod.pro_name not in seen_names:

            if prod.pro_img:
                image_name = str(prod.pro_img)

                if image_name.startswith("/static/"):
                    prod.image_url = image_name

                elif image_name.startswith("static/"):
                    prod.image_url = "/" + image_name

                elif image_name.startswith("images/"):
                    prod.image_url = "/static/" + image_name

                else:
                    prod.image_url = "/media/" + image_name

            else:
                prod.image_url = ""

            unique_products.append(prod)
            seen_names.add(prod.pro_name)

    return render(
        request,
        "product.html",
        {"products": unique_products}
    )

def saveproduct(request):
    if request.method == "POST":
        Product.objects.create(
            pro_name=request.POST.get("pro_name"),
            pro_price=request.POST.get("pro_price"),
            category=request.POST.get("category"),
            pro_img=request.FILES.get("pro_img")
        )

        return JsonResponse({
            "status": "success"
        })

    return JsonResponse({
        "status": "error"
    })

def add_to_cart(request):
    if request.method == "POST":
        data = json.loads(request.body)

        product_id = data.get("id")
        name = data.get("name")
        price = data.get("price")
        image = data.get("image")

        CartItem.objects.create(
            # product_id=product_id,
            cart_name=name,
            cart_price=price,
            cart_img=image,
            cart_email= request.session["user_email"]
        )

        return JsonResponse({
            "status": "success",
            "message": "Product added to cart"
        })

    return JsonResponse({
        "status": "error",
        "message": "Invalid request"
    })

def categories(request):

    category = request.GET.get("category")
    sort = request.GET.get("sort")

    if category:
        products = Product.objects.filter(category=category)
    else:
        products = Product.objects.all()

    if sort == "low_to_high":
        products = products.order_by("pro_price")

    elif sort == "high_to_low":
        products = products.order_by("-pro_price")

    for prod in products:

        if prod.pro_img:

            image_name = str(prod.pro_img)

            if image_name.startswith("/static/"):
                prod.image_url = image_name

            elif image_name.startswith("static/"):
                prod.image_url = "/" + image_name

            elif image_name.startswith("images/"):
                prod.image_url = "/static/" + image_name

            else:
                prod.image_url = "/media/" + image_name

        else:
            prod.image_url = ""

    for prod in products:
        print(prod.pro_name, prod.pro_img, prod.image_url)

    return render(request, "categories.html", {
        "products": products,
        "selected_category": category or ""
    })

def save_cart(request):
    if request.method == "POST":
        email = request.session.get("user_email")

        if not email:
            return JsonResponse({
                "status": "error",
                "message": "Please login first"
            }, status=401)

        data = json.loads(request.body)
        items = data.get("items", [])

        for item in items:

            CartItem.objects.create(
                cart_email=email,
                cart_name=item.get("title"),
                cart_price=item.get("price"),
                cart_img=item.get("image")
            )

        return JsonResponse({
            "status": "success",
            "message": "Cart saved successfully"
        })

    return JsonResponse({
        "status": "error",
        "message": "Invalid request"
    }, status=400)

def updateproductdetails(request):
    if request.method == "POST":
        Product.objects.filter(
            pro_id=request.POST["pro_id1"]
        ).update(
            pro_name=request.POST["pro_name1"],
            pro_price=request.POST["pro_price1"],
            category=request.POST["pro_category1"]
        )
        return HttpResponse(1)

def deleteproductdetails(request):
    if request.method == "POST":
        Product.objects.filter(
            pro_id=request.POST["pro_id2"]
        ).delete()
        return HttpResponse(1)

def about(request):
    return render(request, "about.html")

def get_cart_items(request):

    email = request.session.get("user_email")

    print("CART USER:", email)

    if not email:
        return JsonResponse({
            "status": "error",
            "message": "Please login first."
        }, status=401)

    items = CartItem.objects.filter(cart_email=email)

    print("CART ITEMS:", items)

    cart_items = []

    for item in items:

        cart_items.append({
            "id": item.cart_id,
            "name": item.cart_name,
            "price": str(item.cart_price),
            "image": item.cart_img
        })

    return JsonResponse({
        "status": "success",
        "items": cart_items
    })

def delete_cart_item(request, cart_id):
    if request.method == "DELETE":
        email = request.session.get("user_email")

        if not email:
            return JsonResponse({
                "status": "error",
                "message": "Please login first."
            }, status=401)

        try:

            item = CartItem.objects.get(
                cart_id=cart_id,
                cart_email=email
            )

            item.delete()

            return JsonResponse({
                "status": "success",
                "message": "Product removed from cart."
            })

        except CartItem.DoesNotExist:

            return JsonResponse({
                "status": "error",
                "message": "Cart item not found."
            }, status=404)

    return JsonResponse({
        "status": "error",
        "message": "Invalid request."
    }, status=400)

def checkout(request):
    email = request.session.get("user_email")

    if not email:
        return redirect("login")

    cart_items = CartItem.objects.filter(cart_email=email)
    total = sum(item.cart_price for item in cart_items)

    return render(request, "checkout.html", {
        "cart_items": cart_items,
        "total": total
    })

def place_order(request):

    print("PLACE ORDER VIEW CALLED")

    if request.method == "POST":

        email = request.session.get("user_email")
        address = request.POST.get("address")

        print("EMAIL:", email)
        print("ADDRESS:", address)

        if not email:
            return redirect("login")

        cart_items = CartItem.objects.filter(cart_email=email)

        print("CART ITEMS:", cart_items.count())

        for item in cart_items:
            Orders.objects.create(
                order_email=item.cart_email,
                order_name=item.cart_name,
                order_price=item.cart_price,
                order_img=item.cart_img,
                order_address=address
            )
        send_mail(
            subject="Order placed successfully",
            message=f"Your order placed successfully. Thank you for ordering.",
            from_email=settings.EMAIL_HOST_USER,
            recipient_list=[request.session["user_email"]],
            fail_silently=False,
        )

        cart_items.delete()

        return redirect("userorders")

    return redirect("checkout")

def userorders(request):

    email = request.session.get("user_email")

    if not email:
        return redirect("login")

    orders = Orders.objects.filter(order_email=email)

    return render(request, "userorders.html", {
        "orders": orders
    })

def orders(request):
    email = request.session.get("user_email")
    role = request.session.get("user_role")

    if not email:
        return redirect("login")

    if role != "admin":
        return redirect("index")

    products = Orders.objects.all()

    return render(request, "orders.html", {
        "products": products
    })

def getorderdetails(request):
    if request.method == "POST":

        orders = Orders.objects.all()

        data = []

        for order in orders:
            data.append({
                "order_id": order.order_id,
                "order_email": order.order_email,
                "order_name": order.order_name,
                "order_price": str(order.order_price),
            })

        return JsonResponse(data, safe=False)

    return JsonResponse([], safe=False)

def forgotPass(request):
    return render(request, "forgotPass.html");