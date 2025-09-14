const multer=require("multer");
const path=require("path");
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{
        const ext=path.extname(file.originalname);//user1.jsg e.g...jpg
        cb(null,`${Date.now()}${ext}`);//e.g '1243455'.jpg
    },
})
const upload=multer({
    storage,
    fileFilter:(req,file,cb)=>{
        const filetypes=/jpeg|jpg|png/;
        const extname=filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype=filetypes.test(file.mimetype);
        if(extname && mimetype){
            return cb(null,true);

        }
        cb(new Error("Only images(JPEG,JPG,PNG)are allowed"));
    },
    limits:{fieldSize:5*1025*1024}
})
module.exports=upload;