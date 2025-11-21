const Footer = () => {
  return (
    <div className="p-6 pt-0 mt-auto text-center dark:text-white-dark ltr:sm:text-left rtl:sm:text-right">
      <span className="p-5">
        © {new Date().getFullYear()}. องค์การจัดการน้ำเสีย สงวนลิขสิทธิ์ทั้งหมด
      </span>
    </div>
  );
};

export default Footer;
