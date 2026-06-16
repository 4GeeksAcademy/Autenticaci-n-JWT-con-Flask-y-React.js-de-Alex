export const initialStore = () => {
    return {
        message: null,
        token: sessionStorage.getItem("token") || null,
        user: null
    };
};

export const actions = {
    signup: async (email, password) => {
        let backendUrl = import.meta.env.VITE_BACKEND_URL;
        if (backendUrl.endsWith("/")) {
            backendUrl = backendUrl.slice(0, -1);
        }
        
        const opts = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        };
        try {
            const resp = await fetch(`${backendUrl}/api/signup`, opts);
            if (resp.status !== 201) return false;
            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    },

    login: async (email, password, dispatch) => {
        let backendUrl = import.meta.env.VITE_BACKEND_URL;
        if (backendUrl.endsWith("/")) {
            backendUrl = backendUrl.slice(0, -1);
        }

        const opts = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        };
        try {
            const resp = await fetch(`${backendUrl}/api/login`, opts);
            if (resp.status !== 200) return false;
            
            const data = await resp.json();
            sessionStorage.setItem("token", data.token);
            dispatch({ type: "SET_TOKEN", payload: data.token });
            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    },

    logout: (dispatch) => {
        sessionStorage.removeItem("token");
        dispatch({ type: "CLEAR_TOKEN" });
    }
};

const storeReducer = (store, action) => {
    switch (action.type) {
        case "SET_TOKEN":
            return {
                ...store,
                token: action.payload
            };
        case "CLEAR_TOKEN":
            return {
                ...store,
                token: null
            };
        default:
            return store;
    }
};

export default storeReducer;