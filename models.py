from django.db import models

# Create your models here.
class Register(models.Model):
    reg_id = models.AutoField(primary_key = True)
    reg_name = models.CharField(max_length = 100)
    reg_email = models.CharField(max_length = 100)
    reg_phone = models.CharField(max_length = 100)
    reg_password = models.CharField(max_length = 100)
    reg_role = models.CharField(max_length = 100, choices = [('admin', 'Admin'), ('user', 'User'),])

class Contact(models.Model):
    ct_id = models.AutoField(primary_key = True)
    ct_name = models.CharField(max_length = 100)
    ct_email = models.CharField(max_length = 100)
    ct_phone = models.CharField(max_length = 100)
    ct_subject = models.CharField(max_length = 100)
    ct_message = models.CharField(max_length = 100)

class Product(models.Model):
    pro_id = models.AutoField(primary_key = True)
    pro_name = models.CharField(max_length = 100)
    pro_price = models.DecimalField(max_digits = 10, decimal_places = 2)
    pro_img = models.ImageField(upload_to = 'products/', null = True, blank = True)
    category = models.CharField(max_length = 100, null = True, blank = True)

class CartItem(models.Model):
    cart_id = models.AutoField(primary_key = True)
    cart_email = models.CharField(max_length = 100, null = True, blank = True)
    cart_name = models.CharField(max_length = 100)
    cart_price = models.DecimalField(max_digits = 10, decimal_places = 2)
    cart_img = models.CharField(max_length=500, null=True, blank=True)

def __str__(self):
        return f"{self.cart_email} - {self.name}"

class Orders(models.Model):
    order_id = models.AutoField(primary_key = True)
    order_email = models.CharField(max_length = 100)
    order_name = models.CharField(max_length = 100)
    order_price = models.DecimalField(max_digits = 10, decimal_places = 2)
    order_img = models.ImageField(upload_to = 'orders/')
    order_address = models.CharField(max_length = 255, null = True, blank = True)