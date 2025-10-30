export const initialMovieState = {
  movies: [],
  genres: [],
  loading: false,
  filter: { search: "", genre: "", minDuration: "", maxDuration: "", sort: "" },
  currentMovie: null,
  showEditModal: false
};

export function movieReducer(state, action) {
  switch(action.type) {
    case "START_LOADING": return {...state, loading:true};
    case "SET_MOVIES": return {...state, movies: action.payload, loading:false};
    case "SET_GENRES": return {...state, genres: action.payload};
    case "SET_FILTER": return {...state, filter: {...state.filter, ...action.payload}};
    case "OPEN_EDIT": return {...state, currentMovie: action.payload, showEditModal:true};
    case "CLOSE_EDIT": return {...state, currentMovie: null, showEditModal:false};
    default: return state;
  }
}
