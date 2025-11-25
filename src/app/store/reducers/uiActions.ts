import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export interface ModalPopupState {
  open: boolean;
  title: string;
  isConfirmationModal: boolean;
  isConfirmationPending:boolean;
  content: string;
  actions: React.ReactNode | null;
  confirmation: boolean;
}

const initialState: ModalPopupState = {
  open: false,
  title: '',
  isConfirmationModal: false,
  isConfirmationPending:true,
  content: '',
  actions: null,
  confirmation: false,
};

let _confirmation: ((value: boolean) => void) | null = null;

export const initiateConfirmation = createAsyncThunk<boolean>(
    "uiActions/initiateConfirmation",
    async () => {
        return new Promise((resolve) => {
            _confirmation = resolve
        });
    }
)

const uiActionsSlice = createSlice({
  name: 'uiActions',
  initialState,
  reducers: {
    openModal: (
      state,
      action: {
        payload: { title: string; content: string; isConfirmationModal: boolean; actions?: React.ReactNode; }
      }
    ) => {
      state.open = true;
      state.title = action.payload.title;
      state.isConfirmationModal = action.payload.isConfirmationModal;
      state.content = action.payload.content;
      state.actions = action.payload.actions || null;
      if (action.payload.isConfirmationModal) state.isConfirmationPending = true
    },
    closeModal: (state) => {
      state.open = false;
      state.title = '';
      state.isConfirmationModal = false;
      state.content = '';
      state.actions = null;
      state.isConfirmationPending = false;
    },
    respondToConfirmation: (state, action) => {
        if (_confirmation) {
            _confirmation(action.payload);
            _confirmation = null;
        } else {
            console.warn("No confirmation in progress");
        }
    }
  },
  extraReducers(builder) {
      builder.addCase(initiateConfirmation.fulfilled,(state,action) => {
          state.confirmation = action.payload;
          state.open = false;
          state.title = '';
          state.isConfirmationModal = false;
          state.content = '';
          state.actions = null;
          state.isConfirmationPending = false;
      })
      builder.addCase(initiateConfirmation.pending,(state) => {
          state.isConfirmationPending = true;
      })
      builder.addCase(initiateConfirmation.rejected,(state) => {
          state.isConfirmationPending = false;
      })
  },
});

export const { openModal, closeModal, respondToConfirmation } = uiActionsSlice.actions;
export default uiActionsSlice.reducer;
