require('dotenv').config();

const deploy = hexo.config.deploy;

if (Array.isArray(deploy)) {
  deploy.forEach(item => {
    if (item.type === 'ali-oss') {
      item.accessKeyId = process.env.ALI_OSS_KEY_ID || item.accessKeyId;
      item.accessKeySecret = process.env.ALI_OSS_KEY_SECRET || item.accessKeySecret;
    }
  });
}