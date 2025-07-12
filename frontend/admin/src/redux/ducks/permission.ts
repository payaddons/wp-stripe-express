import { ROLE, ELEMENT_TYPE } from '../../consts/Enum';

export const SET_PERMISSION = 'SET_PERMISSION';

const initState: {
  role: ROLE,
  payments: ELEMENT_TYPE[],
  pages: string[]
} = {
  role: ROLE.FREE,
  payments: [],
  pages: []
}

export default function reducer(state = initState, action) {
  switch (action.type) {
    case SET_PERMISSION:
      return {
        ...state,
        role: action.data,
      };
    default:
      return state;
  }
}