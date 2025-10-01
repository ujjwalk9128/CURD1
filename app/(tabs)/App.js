import React from "react";
import Navigation from "./Navigation";
import { Provider } from "react-redux";
import store from '../../../curdOperation/src/redux/reducer/store';

const App = () => {
  return (
    <Provider store={store}>
      <Navigation />
    </Provider>
  );
};

export default App;
