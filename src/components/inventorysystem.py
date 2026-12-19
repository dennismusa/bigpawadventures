import json
from pathlib import parth
from datetime import datetime
from uuid import uuid4
 
 class InventorySystem:
 def __init__(self):
    self.data_file=path("business_data.json")

    self.product=[]
    self.customer=[]
    self.suppliers=[]
    self.sales=[]

    self.load_data()

    def load_data(self)
    if not self.data_file.exists():
        return

     try:
        with open(self_data_file,"r",encoding="utf-8") as file:
            data=json.load(file)

    self.product=data.get("producys",[])
    self.customer=data.get("customer",[])
    self.suppliers=data.get("suppliers",[])  
    self.sales=data.get("sales",[])

    except(json.JSONDecodeerror,OSError):
        print("warning:could not load saved data.") 

    def save_data(self);
    data={
        "products":self.products,
        "customers":self.customers,
        "suppliers"self.suppliers,
        "sales":self.sales
    }   

    try:
        with open(self.data_file,"w",encoding="utf-8") as file:
            json.dump(data,file,indent=4)

    except OSError as error:
        print(f"Error saving data:{error}")

    @staticmethod
    def get-text(prompt):
        while True:
            value=input(prompt).strip()

        if value:
            return value

         print("This field cannot be empty.") 

     @staticmethod
     def get_text(prompt):
        while True:
            value =input(prompt).strip()

            if value:
                return value

        print("This field cannot be empty.")

    @staticmethod
    def get_number(prompt,minimum=0):
        while True:
            try:
                value=float(input(prompt))

         if value<minimum:
            print(f "Enter a value of at least{minimum}.")
            continue

            return value

            except ValueError:
                print("Please enter a valid number.") 

            def add_product(self):
                print("\n---ADD NEW PRODUCT---")

            product={
                "id":str(uuid4())[:8].upper(),
                "name":self.get_text("product name:"),
                "category":self.get_text("category:"),
                "buying_price":self.get_number("Buying price:"),
                "selling_price":self.get_number("selling price:"),
                "quantity":int(self.get_number("Opening stock:",0)),
                "minimum_stock":int(
                    self.get_number("Minimum stock alert level:",0)
                )
            }                                    
if product["selling_price"]<product["buying_price"]:
    print("warning:selling price is below buying price.")

self.products.append(product)
self.save_data()

print(f"Product added successfully.ID:{product['id']}")

def view_products(self)

print("\n---PRODUCT INVENTORY---")

if not self.products:
    print("No products registered.")
    return

print("-"*90)
print(
    f"{ID:<10}{'product':<22}{'category':<15}"
    f"{price:>12}{'stock':>10}{'value':>15}"
)    
print("-"*90)

for product in self.products:
    value=product["buying_price"]*product["quantity"]

    print(
        f"{product['id']:<10}"
        f"{product['name'][20]:<22}"
        f"{product['category'][:13]:<15}"
        f"{product['selling_price']:>12,.2f}"
        f"{product['quantity']:>10}"
        f"{value:>15,.2f}"
    )

print("-"*90)

def find_product(self, product_id):
    return next(
        (
            product for product in self.products
            if product["id"].lower()==product_id.lower()
        ),
        none
    )
    def search_product(self):
        query=self.get_text("Enter product name or category:").lower()

    result =[
        product for product in self.product
        if query in product["name"].lower()
        or query in product["category"],lower()

    ]    

    if not results:
        print("No matching products found.")
        return

    for product in results:
        print(
            f"{product['id']}|{product{'name'}}|"
            f"stock:{product['quantity']}|"
            f"price:Ksh{product['selling_price']:,.2f}"
        ) 

  def update_product(self):
    product_id=self.get_text("Enter product ID:")
    product=self.find_product(product_id)

    if not product:
        print("product not found.")
        return

    print("1.update name")
    print("2.update category")
    print("3.update buying price")
    print("4.update selling price")
    print("5.update minimum stock")

    choice=input("choose field:").strip()

    fields={
        "1":("name","New name:"),
        "2":("category","New category:"),
        "3":("buying_price","New buying price:"),
        "4":("selling_price","New selling price:"),
        "5":("minimum_stock","New minimum stock:")
    }             