
# MongoDB Basics – Product CRUD, Search, Filter, Sort and API Routes

## Product Object Example

```js
{
    _id: ObjectId("674a12345678901234567890"),
    brand_name: "NIKE",
    color: ["RED", "BLACK"],
    price: 2500,
    gender: "MALE",
    available_quantity: 10,
    size: ["8", "9", "10"],
    category: "SNEAKERS"
}
```

## 1. CRUD Operations (10)

**1. Insert one product**

```js
db.products.insertOne({
    brand_name: "NIKE",
    color: ["RED", "BLACK"],
    price: 2500,
    gender: "MALE",
    available_quantity: 10,
    size: ["8", "9", "10"],
    category: "SNEAKERS"
});
```

**2. Insert multiple products**

```js
db.products.insertMany([
    {
        brand_name: "ADIDAS",
        color: ["WHITE", "BLUE"],
        price: 3000,
        gender: "BOTH",
        available_quantity: 15,
        size: ["7", "8", "9"],
        category: "SPORTS"
    },
    {
        brand_name: "PUMA",
        color: ["BLACK"],
        price: 1800,
        gender: "FEMALE",
        available_quantity: 5,
        size: ["6", "7"],
        category: "CASUAL"
    }
]);
```

**3. Find all products**

```js
db.products.find();
```

**4. Find one product**

```js
db.products.findOne({
    brand_name: "NIKE"
});
```

**5. Find product by ID**

```js
db.products.findOne({
    _id: ObjectId("674a12345678901234567890")
});
```

**6. Update one product**

```js
db.products.updateOne(
    { brand_name: "NIKE" },
    { $set: { price: 2800 } }
);
```

**7. Update multiple products**

```js
db.products.updateMany(
    { category: "SNEAKERS" },
    { $set: { available_quantity: 20 } }
);
```

**8. Replace one product**

```js
db.products.replaceOne(
    { brand_name: "NIKE" },
    {
        brand_name: "NIKE",
        color: ["GREEN", "WHITE"],
        price: 3500,
        gender: "MALE",
        available_quantity: 12,
        size: ["8", "9"],
        category: "CASUAL"
    }
);
```

**9. Delete one product by ID**

```js
db.products.deleteOne({
    _id: ObjectId("674a12345678901234567890")
});
```

**10. Delete multiple products**

```js
db.products.deleteMany({
    category: "SLIPPERS"
});
```


## 2. Search, Filter and Sort Operations (10)

**1. Search by exact brand name**

```js
db.products.find({
    brand_name: "NIKE"
});
```

**2. Search by partial brand name (case-insensitive)**

```js
db.products.find({
    brand_name: { $regex: "nik", $options: "i" }
});
```

**3. Filter by category**

```js
db.products.find({
    category: "SNEAKERS"
});
```

**4. Filter by gender**

```js
db.products.find({
    gender: "MALE"
});
```

**5. Filter by price range**

```js
db.products.find({
    price: {
        $gte: 1000,
        $lte: 3000
    }
});
```

**6. Filter by multiple conditions (AND)**

```js
db.products.find({
    category: "SNEAKERS",
    gender: "MALE",
    price: { $lte: 3000 }
});
```

**7. Filter array fields (color and size)**

```js
db.products.find({
    color: "RED",
    size: "9"
});
```

**8. Filter using OR condition**

```js
db.products.find({
    $or: [
        { category: "SNEAKERS" },
        { category: "SPORTS" }
    ]
});
```

**9. Sort products by price**

```js
// Ascending
db.products.find().sort({ price: 1 });

// Descending
db.products.find().sort({ price: -1 });
```

**10. Combine filter and sort**

```js
db.products.find({
    category: "SNEAKERS",
    price: { $lte: 5000 },
    available_quantity: { $gt: 0 }
})
.sort({ price: 1 });
```

## 3. Product API Routes (Express)

**Base URL**

```text
http://localhost:3000/api/v1/products
```

### CRUD Routes

| # | Method | Route | Operation |
|---|---|---|---|
| 1 | POST | `/` | Create one product |
| 2 | POST | `/bulk` | Create multiple products |
| 3 | GET | `/` | Get all products |
| 4 | GET | `/:id` | Get product by ID |
| 5 | PATCH | `/:id` | Update product by ID |
| 6 | DELETE | `/:id` | Delete product by ID |
| 7 | DELETE | `/category` | Delete products by category |
| 8 | DELETE | `/` | Delete all products |

### Search, Filter and Sort Routes

All search, filter and sort operations use the same GET endpoint:

```http
GET /api/v1/products
```

| # | Operation | Query Parameters |
|---|---|---|
| 1 | Search by exact brand | `?brand_name=NIKE` |
| 2 | Search by partial brand | `?brand_name=nik` |
| 3 | Filter by category | `?category=SNEAKERS` |
| 4 | Filter by gender | `?gender=MALE` |
| 5 | Filter by price range | `?price[gte]=1000&price[lte]=3000` |
| 6 | Filter by multiple conditions | `?category=SNEAKERS&gender=MALE` |
| 7 | Filter by color and size | `?color=RED&size=9` |
| 8 | Filter by available quantity | `?available_quantity=0` |
| 9 | Sort by price ascending | `?sort=price&order=asc` |
| 10 | Sort by price descending | `?sort=price&order=desc` |

### Combined Search, Filter and Sort

**Example 1: Filter by price and available quantity**

```http
GET /api/v1/products?price[lte]=2000&available_quantity=0
```

**Example 2: Filter by category and gender, then sort**

```http
GET /api/v1/products?category=SNEAKERS&gender=MALE&sort=price&order=asc
```

**Example 3: Search by brand, filter by color and price, then sort**

```http
GET /api/v1/products?brand_name=nike&color=RED&price[gte]=1000&price[lte]=5000&sort=price&order=desc
```

### Update Product

**Route**

```http
PATCH /api/v1/products/:id
```

**Request body**

```json
{
    "price": 3000,
    "available_quantity": 20,
    "color": ["RED", "BLACK"]
}
```

### Delete Products by Category

**Route**

```http
DELETE /api/v1/products/category?category=SLIPPERS
```

### Delete Products by id 

**Route**

```http
DELETE /api/v1/products/:id
```


## 4. Important Notes

- MongoDB operations are performed directly on the collection using `db.products`.
- Express API routes expose these operations to clients through HTTP methods.
- `PATCH /:id` is used for partial updates. You do not need separate routes for updating price, quantity, color, etc.
- MongoDB `updateOne()` updates the first matching document. Your existing API updates by product ID.
- `updateMany()` updates all matching documents. A separate API route is optional.
- `replaceOne()` replaces the entire document. A separate API route is optional.
- `deleteMany({})` deletes all documents in the collection. Use the corresponding DELETE API carefully.
- Search, filter and sort can be combined using query parameters in a single GET request.
