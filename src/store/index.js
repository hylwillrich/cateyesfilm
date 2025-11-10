import Vue from 'vue'
import Vuex, { Store } from 'vuex'
import axios from 'axios'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    userID: null,
  },
  getters: {
    getUid(state){
      return state.userID;
    }
  },
  mutations: {
    setId(state, id) {
      state.userID = id;
      console.log(state.userID, "34");
      // let sid = id;
      // return sid;
    }
  },
  actions: {
    acsetId(store) {
      axios.get('permission').then(res => {
        store.commit('setId', res.data.userID)
      
      });
      return store.state.userID;
    }
  },
  modules: {
  }
})

