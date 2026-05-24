import json

# بياناتك كما هي
data = [
    {"category": "food", "name": "أرز بسمتي أسمر ", "": "1ك", "price": "22.00", "image": "rice.png", "unit": "حبه واحدة"},
    # ... (باقي البيانات) ...
]

# كود لتنظيف المفتاح الفارغ وتسميته weight
for item in data:
    if "" in item:
        item["weight"] = item.pop("")

# حفظ البيانات النظيفة في ملف جديد
with open('cleaned_products.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=4)

print("تم تنظيف البيانات بنجاح في ملف cleaned_products.json")