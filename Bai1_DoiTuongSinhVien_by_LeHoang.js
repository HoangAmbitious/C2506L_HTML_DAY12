function chayBai1() {
  let sinhvien = {
    ten: "Nguyen Van A",
    tuoi: 20,
    gioitinh: "nam",
    diem: {
      toan: 8,
      tienganh: 7,
      khoahoc: 9
    }
  };

  // 1. In ra tên và tuổi
  console.log("Tên:", sinhvien.ten);
  console.log("Tuổi:", sinhvien.tuoi);

  // 2. Tính điểm trung bình
  let scores = sinhvien.diem;
  let avg = (scores.toan + scores.tienganh + scores.khoahoc) / 3;
  console.log("Điểm trung bình:", avg);

  // 3. Thêm địa chỉ
  sinhvien.diachi = "Hà Nội";
  console.log("Sau khi thêm địa chỉ:", sinhvien);

  // 4. Xóa giới tính
  delete sinhvien.gioitinh;
  console.log("Sau khi xóa giới tính:", sinhvien);
}
