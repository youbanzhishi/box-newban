// FC在线游戏 - 跳转页面
export default {
  id: 'fcGames',
  title: 'FC在线游戏',
  skipModal: true,
  action() {
    window.open("./game/index.html", '_blank');
  }
};
