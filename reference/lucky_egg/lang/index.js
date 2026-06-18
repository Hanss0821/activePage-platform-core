import Vue from 'vue'
import VueI18n from 'vue-i18n'
import { commonData } from '../api/config.js'
import en from './en.js'
import id from './id.js'

Vue.use(VueI18n)

const _lang = Number(commonData.lang)
const langMap = {
  1: 'en',
  4: 'id',
}
const curLan = langMap[_lang] || 'en'

commonData.locale = curLan
Vue.prototype.commonData = commonData
sessionStorage.setItem('locale', curLan)

console.log('当前语言环境======', curLan)

const i18n = new VueI18n({
  locale: curLan,
  messages: {
    en,
    id,
  },
})

export default i18n
