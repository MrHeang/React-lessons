import React from 'react'
import ProductItem from './ProductItem'


export default function Products(item) {
  

  const allProducts = [
    { id: 1, name: "Áo Sơ mi", price: 150000, image: "https://storage.googleapis.com/ops-shopee-files-live/live/shopee-blog/2023/04/d23153c3-cach-mac-ao-so-mi-dep-1.jpg" },
    { id: 2, name: "Quần tây", price: 500000, image: "https://bizweb.dktcdn.net/100/386/478/products/b11052-nude3-1657528773396.jpg?v=1662520703123" },
    { id: 3, name: "Áo thun", price: 200000, image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/119/564/products/ao-thun-nu-han-quoc-s7082.jpg?v=1715143307560" },
    { id: 4, name: "Quần jeans", price: 600000, image: "https://xuongquanjean.com/public/img/product/800x800/GX4H2c_quan-ong-rong-rach-goi-lon-xanh-dam-7.jpg" },        
    { id: 7, name: "Giày louis-vuitton nam", price: 1300000, image: "https://ngockhanhstore.vn/wp-content/uploads/2022/07/giay-nam-louis-vuitton-chinh-hang.jpg" },
    { id: 8, name: "Giày Skechers nữ", price: 900000, image: "https://bizweb.dktcdn.net/100/480/684/products/10963665303-107751685.jpg?v=1680877084637" },
    { id: 5, name: "Giày Adidas ", price: 950000, image: "https://down-vn.img.susercontent.com/file/1e289d8164430ad80d745030763d301d" },
    { id: 6, name: "Giày Converse", price: 1000000, image: "https://drake.vn/image/catalog/H%C3%ACnh%20content/gi%C3%A0y-sneaker-converse/giay-sneaker-converse-09.jpg" },
  ];

  //order
  let order =[];

  //Thêm giỏ hàng
  let addToCart = (id) => {
    let indexItem = order.findIndex((item) => {
      return item.id == id;
    });

    if(indexItem != -1) {
      order[indexItem].sl++;
    } else {
      order.push({
        id: id,
        sl: 1,
      })
    }
    console.log(order);
  }

  //Render for loop
  let content = [];
  for (let i=0; i<allProducts.length; i++){
    // let item = allProducts[i]
    content.push(
      <ProductItem
        key={allProducts[i].id}
        item={allProducts[i]}
        addToCart={addToCart}
        />
    )
  }

  return (
    <>
    <h1 className='listTitle'>Fashion</h1>
    <div className='product__content'>{content}</div>
    </>
  )
}
