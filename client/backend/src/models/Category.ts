import mongoose, {
  Document,
  Schema,
} from "mongoose";

export interface ICategory
  extends Document {
  name: string;
  image: string;
}

const categorySchema =new Schema<ICategory>(
    {
      name: {
        type: String,
        required: true,
        trim: true,
      },

      image: {
        type: String,
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

const Category = mongoose.model<ICategory>(
    "Category",
    categorySchema
  );

export default Category;