import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Package } from "lucide-react"

export default function ProductsPage() {
  // TODO: Fetch from API
  const products = [
    {
      id: "1",
      name: "Proteína Whey",
      description: "Proteína de suero premium",
      price: 45,
      stock: 23,
      category: "Suplementos",
    },
    { id: "2", name: "Creatina", description: "Creatina monohidratada", price: 25, stock: 15, category: "Suplementos" },
    { id: "3", name: "Shaker", description: "Vaso mezclador 700ml", price: 8, stock: 42, category: "Accesorios" },
    { id: "4", name: "Guantes", description: "Guantes de entrenamiento", price: 15, stock: 8, category: "Accesorios" },
  ]

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-primary">Productos</h1>
          <p className="text-muted-foreground font-medium text-sm mt-2">Gestiona suplementos y accesorios</p>
        </div>
        <Button variant={"default"}  >
          <Plus className="h-4 w-4 mr-2" />
          Agregar Producto
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.id} className=" hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="h-12 w-12 rounded-lg bg-accentflex items-center justify-center mb-4">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <Badge variant="outline">{product.category}</Badge>
              </div>
              <CardTitle className="text-primary font-extrabold text-3xl">{product.name}</CardTitle>
              <p className="text-sm text-primary/70 font-medium mt-1">{product.description}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-secondary-foreground">${product.price}</span>
                  <span className="text-sm text-primary/70">
                    Stock: <span className="font-semibold text-primary">{product.stock}</span>
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="default"
                    size="sm"
                    className="cursor-pointer text-secondary flex-1 rounded-none"
                  >
                    Editar
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 rounded-none cursor-pointer text-xs ">
                    Ver Detalles
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
