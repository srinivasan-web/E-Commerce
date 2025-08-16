exports.getProducts = (res , req,next) =>{
        res.json({
            success:true,
            name:"Srinivasan"
        })
}
exports.getSingle = (res, req, next) => {
  res.json({
    success: true,
    name: "Srinivasan",
    age:'srinivasan'
  });
};