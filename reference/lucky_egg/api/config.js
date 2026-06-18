import {createCommonData, createRequest} from "@resource/api/commonFactory.js"

// 添加公共参数
const params = {};

const commonData = createCommonData(params);

// 在请求拦截中添加新的参数
const customInterceptor = (config, data) => {
    return config;
}
const request = createRequest(commonData, customInterceptor);


export { request, commonData };