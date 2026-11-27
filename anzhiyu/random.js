var posts=["2025/09/21/BigData1/","2025/10/23/BigData2/","2025/11/13/BigData3/","2025/12/04/BigData5/","2025/12/11/BigData7/","2025/11/20/BigDataBigHomework/","2026/02/27/Linear-Algebra-Done-Right-note-1/","2024/01/10/Mandelbrot-Set/","2026/02/17/Princeton-calculus-Reader-revised-edition-note-1/","2026/02/18/Princeton-calculus-Reader-revised-edition-note-2/","2026/02/19/Princeton-calculus-Reader-revised-edition-note-3/","2026/02/21/Princeton-calculus-Reader-revised-edition-note-4/","2026/02/22/Princeton-calculus-Reader-revised-edition-note-5/","2026/02/28/Princeton-calculus-Reader-revised-edition-note-6/","2025/05/21/bochs-debug-commend/","2023/12/25/cf1902E/","2023/12/19/cf1913D/","2025/05/25/computer-security-4/","2025/06/01/computer-security-5/","2026/01/13/csInternetHW/","2025/03/22/first-time-k-song/","2024/12/28/hello-world/","2025/12/16/how-to-upload-pic-to-picbed-directly-in-vscode/","2025/05/21/os-7/","2025/05/22/os-8/","2025/04/23/os_0/","2026/02/14/research-notes/","2026/10/11/study-2026-10-11-96bc21e9/","2026/10/11/study-2026-10-11-99f751cc/","2026/10/12/study-2026-10-12-55f94227/","2026/10/12/study-2026-10-12-627b6e49/","2026/10/12/study-2026-10-12-67693d52/","2026/10/13/study-2026-10-13-6c958ed3/","2026/10/13/study-2026-10-13-77e46e6a/","2026/10/13/study-2026-10-13-7b3700eb/","2026/10/13/study-2026-10-13-ea6bd1fb/","2026/10/13/study-2026-10-13-c519e972/","2026/10/14/study-2026-10-14-15e29c3d/","2026/10/14/study-2026-10-14-3d546cc8/","2026/10/14/study-2026-10-14-4c9e42c3/","2026/10/14/study-2026-10-14-8caab09b/","2026/10/14/study-2026-10-14-d80348b1/","2026/10/14/study-2026-10-14-dc7a31e1/","2026/10/14/study-2026-10-14-dc848ebf/","2026/10/15/study-2026-10-15-4123e0b5/","2026/10/15/study-2026-10-15-41b3728c/","2026/10/15/study-2026-10-15-77b36f13/","2026/10/15/study-2026-10-15-b2c881eb/","2026/10/15/study-2026-10-15-d8669070/","2026/10/16/study-2026-10-16-10f703ad/","2026/10/16/study-2026-10-16-f5eaa4fe/","2026/10/18/study-2026-10-18-f2c356df/","2026/10/22/study-2026-10-22-38e7b4bb/","2026/10/27/study-2026-10-27-47bba56d/","2026/10/27/study-2026-10-27-625b6f5a/","2026/10/27/study-2026-10-27-7710dcc4/","2026/10/28/study-2026-10-28-740a6b47/","2026/10/28/study-2026-10-28-b3c85aad/","2026/11/02/study-2026-11-02-b205d665/","2026/11/04/study-2026-11-04-238cd840/","2026/11/04/study-2026-11-04-6e56bbf6/","2026/11/04/study-2026-11-04-c5fdec35/","2026/11/05/study-2026-11-05-054f917c/","2026/11/05/study-2026-11-05-38284217/","2026/11/05/study-2026-11-05-2f7bc0ad/","2026/11/05/study-2026-11-05-5cd8a68d/","2026/11/05/study-2026-11-05-5d5dcd66/","2026/11/05/study-2026-11-05-95fb7e77/","2026/11/05/study-2026-11-05-63edae2e/","2026/11/05/study-2026-11-05-a96bfe5c/","2026/11/05/study-2026-11-05-dba9ea2f/","2026/11/06/study-2026-11-06-23553211/","2026/11/06/study-2026-11-06-27da6f08/","2026/11/06/study-2026-11-06-564130c4/","2026/11/06/study-2026-11-06-6129ab4a/","2026/11/06/study-2026-11-06-6941b863/","2026/11/06/study-2026-11-06-bf704dec/","2026/11/07/study-2026-11-07-14aec1ed/","2026/11/07/study-2026-11-07-6fbbac92/","2026/11/08/study-2026-11-08-77c891b2/","2026/11/08/study-2026-11-08-aaf4e1d8/","2026/11/10/study-2026-11-10-2ca2dec5/","2026/11/10/study-2026-11-10-85df097f/","2026/11/11/study-2026-11-11-df190784/","2026/11/12/study-2026-11-12-48f092e4/","2026/11/12/study-2026-11-12-77d048a3/","2026/11/13/study-2026-11-13-6c9e4833/","2026/11/13/study-2026-11-13-90d5d689/","2026/11/13/study-2026-11-13-fd8c3842/","2026/11/13/study-2026-11-13-ab054ed9/","2026/11/14/study-2026-11-14-394ac3a1/","2026/11/14/study-2026-11-14-71209e96/","2026/11/14/study-2026-11-14-8bfe2a73/","2026/11/14/study-2026-11-14-9184bad9/","2026/11/14/study-2026-11-14-b7661cf7/","2026/11/14/study-2026-11-14-fa74b894/","2026/11/17/study-2026-11-17-70cbd219/","2026/11/15/study-2026-11-15-4254f0d1/","2026/11/18/study-2026-11-18-4f5735d6/","2026/11/19/study-2026-11-19-77933972/","2026/11/18/study-2026-11-18-586a606f/","2026/11/20/study-2026-11-20-4e432922/","2026/11/23/study-2026-11-23-49b66b4c/","2026/11/25/study-2026-11-25-20a35b9b/","2026/11/24/study-2026-11-24-5b5023c4/","2026/11/27/study-2026-11-27-1cb515cd/","2026/11/27/study-2026-11-27-231f7aed/","2026/11/27/study-2026-11-27-61093157/","2026/11/27/study-2026-11-27-20329170/","2026/11/27/study-2026-11-27-746a8d83/","2026/11/27/study-2026-11-27-7c3d3d94/","2026/11/27/study-2026-11-27-9c7c8614/","2026/11/27/study-2026-11-27-f9fdf822/","2026/11/27/study-log-index/","2024/12/28/transformer-replication/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };var friend_link_list=[{"name":"Hexo","link":"https://hexo.io/zh-tw/","avatar":"https://d33wubrfki0l68.cloudfront.net/6657ba50e702d84afb32fe846bed54fba1a77add/827ae/logo.svg","descr":"快速、简单且强大的网站框架"},{"name":"anzhiyu主题","link":"https://blog.anheyu.com/","avatar":"https://npm.elemecdn.com/anzhiyu-blog-static@1.0.4/img/avatar.jpg","descr":"生活明朗，万物可爱","siteshot":"https://npm.elemecdn.com/anzhiyu-theme-static@1.1.6/img/blog.anheyu.com.jpg"},{"name":"安知鱼","link":"https://blog.anheyu.com/","avatar":"https://npm.elemecdn.com/anzhiyu-blog-static@1.0.4/img/avatar.jpg","descr":"生活明朗，万物可爱","siteshot":"https://npm.elemecdn.com/anzhiyu-theme-static@1.1.6/img/blog.anheyu.com.jpg","color":"vip","tag":"技术"},{"name":"Rougamo","link":"https://rougamorika.github.io","avatar":"https://bu.dusays.com/2025/03/20/67dbd4bb807e5.jpg","descr":"一起开启新概念电信","recommend":true,"siteshot":"https://bu.dusays.com/2025/03/20/67dbd4bb807e5.jpg","color":"vip","tag":"数学"},{"name":"安知鱼","link":"https://blog.anheyu.com/","avatar":"https://npm.elemecdn.com/anzhiyu-blog-static@1.0.4/img/avatar.jpg","descr":"生活明朗，万物可爱","recommend":true},{"name":"Rougamo","link":"https://rougamorika.github.io","avatar":"https://bu.dusays.com/2025/03/20/67dbd4bb807e5.jpg","descr":"一起开启新概念电信","recommend":true},{"name":"猫涅的秘密结社","link":"https://www.maonie.top/","avatar":"https://www.maonie.top/img/butterfly-icon.png","descr":"仿生猫会梦到电子鱼吗？"}];
    var refreshNum = 1;
    function friendChainRandomTransmission() {
      const randomIndex = Math.floor(Math.random() * friend_link_list.length);
      const { name, link } = friend_link_list.splice(randomIndex, 1)[0];
      Snackbar.show({
        text:
          "点击前往按钮进入随机一个友链，不保证跳转网站的安全性和可用性。本次随机到的是本站友链：「" + name + "」",
        duration: 8000,
        pos: "top-center",
        actionText: "前往",
        onActionClick: function (element) {
          element.style.opacity = 0;
          window.open(link, "_blank");
        },
      });
    }
    function addFriendLinksInFooter() {
      var footerRandomFriendsBtn = document.getElementById("footer-random-friends-btn");
      if(!footerRandomFriendsBtn) return;
      footerRandomFriendsBtn.style.opacity = "0.2";
      footerRandomFriendsBtn.style.transitionDuration = "0.3s";
      footerRandomFriendsBtn.style.transform = "rotate(" + 360 * refreshNum++ + "deg)";
      const finalLinkList = [];
  
      let count = 0;

      while (friend_link_list.length && count < 3) {
        const randomIndex = Math.floor(Math.random() * friend_link_list.length);
        const { name, link, avatar } = friend_link_list.splice(randomIndex, 1)[0];
  
        finalLinkList.push({
          name,
          link,
          avatar,
        });
        count++;
      }
  
      let html = finalLinkList
        .map(({ name, link }) => {
          const returnInfo = "<a class='footer-item' href='" + link + "' target='_blank' rel='noopener nofollow'>" + name + "</a>";
          return returnInfo;
        })
        .join("");
  
      html += "<a class='footer-item' href='/link/'>更多</a>";

      document.getElementById("friend-links-in-footer").innerHTML = html;

      setTimeout(()=>{
        footerRandomFriendsBtn.style.opacity = "1";
      }, 300);
    };