//import logo from './logo.svg';
import './App.css';
import React, { useState } from "react";

const categories = [
  "벽걸이형",
  "스탠드형",
  "시스템 에어컨",
];

const products = [
  { id: 1, category: "벽걸이형", name: "삼성전자 AR06D9150HZT 화이트", price: 690000 },
  { id: 2, category: "벽걸이형", name: "LG전자 SQ07EZ1WBS 오브제 화이트", price: 650000 },
  { id: 3, category: "벽걸이형", name: "캐리어 CS09A2V 원룸·사무실용", price: 590000 },
  { id: 4, category: "벽걸이형", name: "삼성전자 AR11D1150HZT 침실·서재용", price: 790000 },

  { id: 5, category: "스탠드형", name: "삼성전자 무풍 인버터 스탠드형", price: 1290000 },
  { id: 6, category: "스탠드형", name: "LG전자 휘센 듀얼 인버터", price: 1450000 },
  { id: 7, category: "스탠드형", name: "캐리어 인버터 스탠드 냉난방기", price: 1190000 },

  { id: 8, category: "시스템 에어컨", name: "삼성전자 1WAY 시스템 에어컨", price: 890000 },
  { id: 9, category: "시스템 에어컨", name: "LG전자 4WAY 시스템 에어컨", price: 1150000 },
];

function App() {

   const [activeCategory, setActiveCategory] = useState("벽걸이형");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredProducts = products.filter(
    (product) => product.category === activeCategory
  );

  const selectCategory = (category) => {
    setActiveCategory(category);
    setMenuOpen(false);
  };


  return (
    <div className="App">
      <header className="App-header">
         <div className="logo">로고이미지</div>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(true)}
          aria-label="전체 메뉴 열기"
        >
        <span>☰</span>
        </button>  
      </header>

       {/* Category Tabs */}
      <nav className="category-tabs">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-tab ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => selectCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      {/* Main */}
      <main className="main">

        <div className="product-heading">
          <h2>
            {activeCategory} 모델 ({filteredProducts.length})
          </h2>
          <span className="install-badge">기본설치 포함</span>
        </div>

        {/* Product List */}
        <section className="product-list">
          {filteredProducts.map((product, index) => (
            <article className="product-card" key={product.id}>

              <div className="product-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>

                <div className="product-price">
                  {product.price.toLocaleString("ko-KR")}
                  <span>원</span>
                </div>
              </div>

            </article>
          ))}
        </section>

      </main>
         {/* Footer */}
      <footer className="footer">
        <strong>회사명</strong>
        <p>이메일 : contact@company.com</p>
        <p>연락처 : 02-0000-0000</p>
        <small>Copyright © 2026 Company. All rights reserved.</small>
      </footer>

      {/* Menu Overlay */}
      {menuOpen && (
        <div
          className="menu-overlay"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            className="side-menu"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="side-menu-header">
              <div>
                <span className="side-logo">로고이미지</span>
                <h2>전체 메뉴</h2>
              </div>

              <button
                className="close-button"
                onClick={() => setMenuOpen(false)}
                aria-label="메뉴 닫기"
              >
                ×
              </button>
            </div>

            <div className="side-menu-content">

              <div className="menu-section">
                <h4>기종별 에어컨</h4>

                {categories.map((category) => (
                  <button
                    key={category}
                    className="side-menu-item"
                    onClick={() => selectCategory(category)}
                  >
                    {category} 에어컨
                    <span>→</span>
                  </button>
                ))}
              </div>

              <div className="menu-section">
                <h4>고객 안내</h4>

                <button className="side-menu-item">
                  기본 설치 및 배관 기준
                  <span>→</span>
                </button>

                <button className="side-menu-item">
                  방문 견적 및 고객센터
                  <span>→</span>
                </button>
              </div>

            </div>

            <div className="menu-bottom">
              <strong>전 모델 정품 자재 시공</strong>
              <p>평일·주말 예약 상담 운영</p>
              <p>09:00 ~ 20:00</p>
            </div>

          </aside>
        </div>
      )}

    </div>
  );
}

export default App;
