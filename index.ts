type productId = number;
type productName = string;
type SKU = string;
type quantity = number;
type price = number;
type productCategory = 'technology' |'clothing' |'food' | 'home'

type supplierId = number;
type suppliername = string

type inventoryId = number;
type inventoryname = string

interface Supplier {
  SupplierId: supplierId,
  name: suppliername
}
interface Inventory {
    InventoryId: inventoryId,
    name: inventoryname
}

interface Iproduct{
    ProductId: productId,
    supplierid: supplierId,
    ProductName: productName,
    SKU:SKU,
    category:productCategory,
    Quantity: quantity,
    Price:price
} 

// se llenan los datos
const supliers: Supplier  = {
    SupplierId:1,
    name:'ronaldo',
}

// se llenan los datos
const inventorys: Inventory  = {
    InventoryId:1,
    name:'bodega 1',
}

// arreglo con los productos
const products: Iproduct[] = [
    {
        ProductId: 1,
        supplierid: 1,
        ProductName: "potatoes",
        SKU:"13213",
        category:"technology",
        Quantity: 1,
        Price: 200
    }
]

