import { createSlice } from '@reduxjs/toolkit';

const contactSlice = createSlice({
  name: 'contact',
  initialState: {
    form: {
      nom: '',
      email: '',
      telephone: '',
      profil: '',
      formation: '',
      financement: '',
      handicap: '',
      message: '',
      accepte: false,
    },
    submitted: false,
  },
  reducers: {
    updateField(state, action) {
      const { field, value } = action.payload;
      state.form[field] = value;
    },
    submitForm(state) {
      state.submitted = true;
    },
    resetForm(state) {
      state.form = {
        nom: '',
        email: '',
        telephone: '',
        profil: '',
        formation: '',
        financement: '',
        handicap: '',
        message: '',
        accepte: false,
      };
      state.submitted = false;
    },
  },
});

export const { updateField, submitForm, resetForm } = contactSlice.actions;
export default contactSlice.reducer;
