import { Icon, Scale } from "lucide-react-native";
import React, { useEffect, useRef } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

const TabButtom = (props) => {
  const { item, onPress, accessbilityStates } = props;
  const focus = accessbilityStates.selected;
  const viewRef = useRef(null);

  useEffect(() => {
    if(focus){
        viewRef.current.animate({ 0: { scale: 1 }, 1: { scale: 1.3 } });
    }else{
         viewRef.current.animate({ 0: { scale: 1.3 }, 1: { scale: 1 } });
    }
  }, [focus]);
  return <TouchableOpacity onPress={onPress} activeOpacity={1} >


    <Animation.View ref={viewRef} duration={2000} >
<Icon type={item.type} name={item.activeIcon}  color={focus ? ""}/>

    </Animation.View>
  </TouchableOpacity>;
};



export default TabButtom;
