import Category from "../models/Category.js";
import {
  fileSize,
  isEmpty,
  isValidMongoId,
} from "../utils/validation/validate.js";
import { errorResponse, successResponse } from "../utils/helpers/response.js";
import { APP_CONFIG } from "../constants/appConfig.js";
import { FILE_CONFIG } from "../constants/fileConfig.js";
import { ENV } from "../configs/Env.js";
import { cloudinaryImageRemover } from "../utils/helpers/imageRemover.js";
import { cloudinaryImageUploader } from "../utils/helpers/imageUploader.js";
import { extractPublicIdFromUrl } from "../utils/helpers/extractPublicIdFromUrl.js";

const { DEFAULT_PAGE, DEFAULT_LIMIT, ESCAPED_SEARCH_REGEX } = APP_CONFIG;

const {
  IMAGE: { maxSize, mimeTypes },
} = FILE_CONFIG;

const { SHOCARTY_CATEGORY } = ENV;

export const addCategory = async (req, res) => {
  let uploadPublicIds = [];
  try {
    console.log("Category : addCategory() : Exceution Start");
    const { categoryName, description } = req.body;
    const { categoryImage } = req.files || {};
    const CategoryImage = Array.isArray(categoryImage)
      ? categoryImage[0]
      : categoryImage;
    if (isEmpty(categoryName) || isEmpty(description)) {
      return errorResponse(res, {
        message: "All fileds is required",
        statusCode: 400,
      });
    }
    const categoryname = categoryName.trim().toLowerCase();
    let isCatExist = await Category.findOne({
      categoryName: categoryname,
    });
    if (isCatExist) {
      return errorResponse(res, {
        message: "Category already exist",
        statusCode: 409,
      });
    }
    if (!CategoryImage || typeof CategoryImage !== "object") {
      return errorResponse(res, {
        message: "Category image is required and must be a valid file",
      });
    }
    if (!CategoryImage.mimetype.startsWith("image")) {
      return errorResponse(res, {
        message: "Category image must be an image",
        statusCode: 400,
      });
    }
    if (!mimeTypes.includes(CategoryImage.mimetype)) {
      return errorResponse(res, {
        message: `Only ${mimeTypes.map((i) =>
          i
            .split("/")
            .filter((i) => i !== "image")
            .join(" "),
        )} files are allowed`,
        statusCode: 400,
      });
    }
    if (fileSize(CategoryImage.size, maxSize)) {
      return errorResponse(res, {
        message: "Category image must be less than 5MB",
        statusCode: 400,
      });
    }
    const totCat = await Category.countDocuments();
    if (totCat >= 20) {
      return errorResponse(res, {
        message: "Maxiumum 20 category can be added",
        statusCode: 400,
      });
    }
    const catImage = await cloudinaryImageUploader(
      CategoryImage,
      SHOCARTY_CATEGORY,
    );
    let CategoryUrl = null;
    if (!isEmpty(catImage)) {
      CategoryUrl = catImage.secure_url;
      uploadPublicIds.push(catImage.public_id);
    }
    const category = await Category.create({
      categoryImage: CategoryUrl,
      categoryName: categoryname,
      description,
    });
    console.log("Category : addCategory() : Exceution End");
    return successResponse(res, {
      data: { category },
      statusCode: 201,
      message: "Category added successfully",
    });
  } catch (error) {
    await Promise.all(
      uploadPublicIds.map((pid) => cloudinaryImageRemover(pid)),
    );
    console.log(`Error: ${error.message} failed to add category`);
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  }
};

export const getCategories = async (req, res) => {
  try {
    console.log("Category : getCategories() : Exceution Start");
    const { search } = req.query;
    let query = { deleted: { $ne: true } };
    const escapedSearch = search?.replace(ESCAPED_SEARCH_REGEX, "\\$&");
    if (!isEmpty(escapedSearch)) {
      query.$or = [
        { categoryName: { $regex: escapedSearch, $options: "i" } },
        { description: { $regex: escapedSearch, $options: "i" } },
      ];
    }
    const category = await Category.find(query).sort({ createdAt: -1 });
    if (!category) {
      return errorResponse(res, {
        message: "Category is empty",
        statusCode: 404,
      });
    }
    console.log("Category : getCategories() : Exceution End");
    return successResponse(res, {
      data: { category },
      statusCode: 200,
      message: "Category data fetched successfully",
    });
  } catch (error) {
    console.log(`Error: ${error.message} failed to get categories`);
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  }
};

export const getCategory = async (req, res) => {
  try {
    console.log("Category : getCategory() : Exceution Start");
    const { categoryId } = req.body;
    if (!isValidMongoId(categoryId)) {
      return errorResponse(res, {
        message: "Invalid mongoid",
        statusCode: 422,
      });
    }
    const category = await Category.findOne({ _id: categoryId });
    if (!category) {
      return errorResponse(res, {
        message: "Category not found",
        statusCode: 404,
      });
    }
    console.log("Category : getCategory() : Exceution End");
    return successResponse(res, {
      data: { category },
      statusCode: 200,
      message: "Category data fetched successfully",
    });
  } catch (error) {
    console.log(`Error: ${error.message} failed to get category`);
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  }
};

export const editCategory = async (req, res) => {
  let uploadPublicIds = [];
  try {
    console.log("Category : editCategory() : Exceution Start");
    const { categoryId, categoryName, description } = req.body;
    const { categoryImage } = req.files || {};
    const CategoryImage = Array.isArray(categoryImage)
      ? categoryImage[0]
      : categoryImage;
    if (!isValidMongoId(categoryId)) {
      return errorResponse(res, {
        message: "Invalid mongoid",
        statusCode: 422,
      });
    }
    const category = await Category.findById(categoryId);
    if (!category) {
      return errorResponse(res, {
        message: "Category not exist",
        statusCode: 404,
      });
    }
    if (!isEmpty(categoryName)) {
      const categoryname = categoryName.trim().toLowerCase();
      const isCatExist = await Category.findOne({
        categoryName: categoryname,
        _id: { $ne: categoryId },
      });

      if (isCatExist) {
        return errorResponse(res, {
          message: "Category already exist",
          statusCode: 409,
        });
      }
      category.categoryName = categoryname;
    }
    if (!isEmpty(description)) {
      category.description = description;
    }
    let oldCategoryImage;
    if (!isEmpty(CategoryImage)) {
      oldCategoryImage = category.categoryImage;
    }
    if (CategoryImage) {
      if (!CategoryImage || typeof CategoryImage !== "object") {
        return errorResponse(res, {
          message: "Category image is required and must be a valid file",
        });
      }
      if (!CategoryImage.mimetype.startsWith("image")) {
        return errorResponse(res, {
          message: "Category image must be an image",
          statusCode: 400,
        });
      }
      if (!mimeTypes.includes(CategoryImage.mimetype)) {
        return errorResponse(res, {
          message: `Only ${mimeTypes.map((i) =>
            i
              .split("/")
              .filter((i) => i !== "image")
              .join(" "),
          )} files are allowed`,
          statusCode: 400,
        });
      }
      if (fileSize(CategoryImage.size, maxSize)) {
        return errorResponse(res, {
          message: "Category image must be less than 5MB",
          statusCode: 400,
        });
      }
      const catImage = await cloudinaryImageUploader(
        CategoryImage,
        SHOCARTY_CATEGORY,
      );
      let CategoryUrl = null;
      if (!isEmpty(catImage)) {
        CategoryUrl = catImage.secure_url;
        uploadPublicIds.push(catImage.public_id);
        category.categoryImage = CategoryUrl;
      }
    }
    const newCat = await category.save();
    if (!isEmpty(oldCategoryImage)) {
      await cloudinaryImageRemover(extractPublicIdFromUrl(oldCategoryImage));
    }
    console.log("Category : editCategory() : Exceution End");
    return successResponse(res, {
      data: { category: newCat },
      message: "Category data updated successfully",
    });
  } catch (error) {
    console.log(`Error: ${error.message} failed to edit category`);
    await Promise.all(
      uploadPublicIds.map((pid) => cloudinaryImageRemover(pid)),
    );
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    console.log("Category : deleteCategory() : Exceution Start");
    const { categoryId } = req.body;
    if (!isValidMongoId(categoryId)) {
      return errorResponse(res, {
        message: "Invalid mongoid",
        statusCode: 422,
      });
    }
    const delCat = await Category.findOneAndUpdate(
      { _id: categoryId, deleted: false },
      { deleted: true },
      { new: true },
    );
    if (!delCat) {
      return errorResponse(res, {
        message: "Category not exist",
        statusCode: 404,
      });
    }
    console.log("Category : deleteCategory() : Exceution End");
    return successResponse(res, { message: "Category deleted successfully" });
  } catch (error) {
    console.log(`Error: ${error.message} failed to delete category`);
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  }
};
