import ProductImageUpload from "@/components/Admin-view/image-upload";
import AdminProductTile from "@/components/Admin-view/product-tile";
import CommonForm from "@/components/Common/form";
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { addProductFormElements } from "@/config";
import { addNewProduct, fetchAllProducts } from "@/store/admin/products-slice";
import { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

const initialFormData = {
  image : null,
  title : '',
  description : '',
  category :'',
  brand : '',
  price : '',
  salePrice :'',
  totalStock : '',
  averageReview : 0,

}


function AdminProducts() {

  const [ openCreateProductsDialog, setOpenCreateProductsDialog ]  = 
    useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');
  const [imageLoadingState,setImageLoadingState] = useState(false); 
  const [ currentEditedId , setCurrentEditedId] = useState(null);

  const { productList } = useSelector((state) =>  state.adminProducts);
  const dispatch = useDispatch();
 

  function onSubmit(event){
    event.preventDefault();

    currentEditedId !== null
    dispatch(addNewProduct ({
      ...formData,
      image : uploadedImageUrl,
    })
  ).then((data) => {
      console.log(data);
      if(data?.payload?.success){
        dispatch(fetchAllProducts());
        setOpenCreateProductsDialog(false);
        setImageFile(null);
        setFormData(initialFormData);
        toast({
          title : 'Product add successfully',
      });
      }
    });
  }

  function handleDelete(getCurrentProductId) {
    console.log(getCurrentProductId);
    dispatch(deleteProduct(getCurrentProductId)).then(data=> {
      if(data?.payload?.success){
        dispatch(fetchAllProducts());
      }
    })
  }

  function isFormValid() {
    return Object.keys(formData)
      .map((key) => formData[key] !== "")
      .every((item) => item);
  }

  useEffect(() => {
    dispatch(fetchAllProducts());
  },[dispatch]);

  console.log(formData , "productList");

  return (
  <Fragment>
    <div className="mb-5 w-full flex justify-end">
      <Button onClick={() => setOpenCreateProductsDialog(true)}>
        Add new Products 
      </Button>
    </div>
    <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
      {
        productList && productList.length > 0 
        ? productList.map(productItem =>
           <AdminProductTile
           key={productItem._id}  
           setFormData = {setFormData} 
           setOpenCreateProductsDialog={setOpenCreateProductsDialog} 
           setCurrentEditedId = {setCurrentEditedId } 
           product={productItem} 
           handleDelete={handleDelete}
           />
          )
         : null
      }
    </div>
    <Sheet 
    open={openCreateProductsDialog} 
    onOpenChange={() => {
      setOpenCreateProductsDialog(false);
      setCurrentEditedId(null    )
    }}
    >
      <SheetContent side="right" className="overflow-auto">
        <SheetHeader>
          <SheetTitle> Add new Product </SheetTitle>
        </SheetHeader>
        <ProductImageUpload 
          imagefile={imageFile} 
          setImageFile={setImageFile}
          uploadedImageUrl={uploadedImageUrl} 
          setUploadedImageUrl={setUploadedImageUrl}
          setImageLoadingState={setImageLoadingState}
          imageLoadingState={imageLoadingState}
          isEditMode ={currentEditedId !== null}
          currentEditedId={currentEditedId}
          />

        <div className="py-6">
          <CommonForm  
          onsubmit={onSubmit} 
          formData={formData} 
          setFormData={setFormData} 
          buttonText={currentEditedId !== null ? "edit" : "Add"} 
          formControls={addProductFormElements} 
          isBtnDisabled={!isFormValid()}
          />
          
        </div>
      </SheetContent>
    </Sheet>
  </Fragment> 
)}

export default AdminProducts;