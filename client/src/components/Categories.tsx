import { Category } from "../types/Category";

interface CategoriesProps {
  categories: Category[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

const Categories = ({
  categories,
  selectedCategory,
  setSelectedCategory,
}: CategoriesProps) => {
  return (
    <div
      style={{
        display: "flex",
        gap: "14px",
        padding: "10px",
        backgroundColor: "#fff",
        overflowX: "auto",
        borderBottom: "1px solid #eee",
        alignItems: "center",
      }}
    >
    
      <div
        onClick={() => setSelectedCategory("all")}
        style={{
          minWidth: "70px",
          textAlign: "center",
          cursor: "pointer",
          padding: "5px",
          borderRadius: "6px",
          border:
            selectedCategory === "all"
              ? "2px solid #2874f0"
              : "2px solid transparent",
        }}
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/2921/2921222.png"
          width={45}
          height={45}
          alt="all"
        />
        <p style={{ fontSize: "12px" }}>All</p>
      </div>

  
      {categories.map((category) => {
        const categoryName = category.name
          ? category.name.toLowerCase().trim()
          : "";

        return (
          <div
            key={category._id}
            onClick={() => setSelectedCategory(categoryName)}
            style={{
              minWidth: "70px",
              textAlign: "center",
              cursor: "pointer",
              padding: "5px",
              borderRadius: "6px",
              border:
                selectedCategory === categoryName
                  ? "2px solid #2874f0"
                  : "2px solid transparent",
            }}
          >
            <img
              src={category.image}
              width={45}
              height={45}
              style={{ objectFit: "contain" }}
              alt={category.name}
            />
            <p style={{ fontSize: "12px" }}>{category.name}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Categories;