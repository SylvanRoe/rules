/*
 * 微信公众号文章内嵌广告去除（自用版）
 * 思路源自 Choler / NobyDa 的 getappmsgad 处理；加了 JSON 解析保护，
 * 响应不是 JSON 时原样放行，避免文章打不开。
 * QuantumultX:
 * ^https?:\/\/mp\.weixin\.qq\.com\/mp\/getappmsgad url script-response-body https://raw.githubusercontent.com/SylvanRoe/rules/main/WeChatOfficialAccountAds.js
 * hostname = mp.weixin.qq.com
 */
try {
  const obj = JSON.parse($response.body);
  obj.advertisement_num = 0;
  obj.advertisement_info = [];
  delete obj.appid;
  $done({ body: JSON.stringify(obj) });
} catch (e) {
  $done({});
}
