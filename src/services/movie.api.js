import api from "./api"

export const getListMovieApi= async (maNhom,soTrang,soPhanTuTrenTrang)=>{
try{
const response=await api.get(`QuanLyPhim/LayDanhSachPhim?maNhom=${maNhom}&soTrang=${soTrang}&soPhanTuTrenTrang=${soPhanTuTrenTrang}`)
return response.data.content;
}catch(error){
  console.log(error);
  
}
}