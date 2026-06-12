// 头部组件
export default function renderHeader() {
  return `
    <header>
      <div class="container">
        <nav>
          <div class="logo">
            <i class="fas fa-tools"></i>
            <span>工具百宝箱</span>
          </div>
          <ul class="nav-links">
            <li><a href="#">所有工具</a></li>
            <li><a href="https://newban.cn/">关于</a></li>
            <li><a href="https://newban.cn/">联系</a></li>
          </ul>
        </nav>
      </div>
    </header>
  `;
}
