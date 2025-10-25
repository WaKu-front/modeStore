import { createStore } from "vuex";

let id = 1;

const store = createStore({
    state: {
        users: [
            { id: id++, name: 'Miran', admin: true },
            { id: id++, name: 'Ruslan', admin: false },
            { id: id++, name: 'Nikita', admin: true },
            { id: id++, name: 'Stas', admin: false },
        ],
        user: null
    },
    mutations: {
        setUser(state, payload) {
            state.user = payload
        }

    },
    actions: {
        setUser({ commit }) {
            setTimeout(() => {
                const newUser = {
                    id: id++,
                    name: 'Dasha',
                    admin: false
                }
                commit('setUser', newUser)
            }, 3000)
        },

    },
    getters: {
        getUserAdmin(state) {
            return state.users.filter((user) => user.admin === true)
        }
    },
});

export default store;