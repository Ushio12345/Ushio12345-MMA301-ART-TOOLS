import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon } from "lucide-react-native";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

import { LoginFormType, loginSchema } from "@/constants/schemas/auth.schema";
import { Button, ButtonText } from "../ui/button";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "../ui/form-control";
import { Input, InputField } from "../ui/input";

type LoginFormProps = {
  onSubmit: (data: LoginFormType) => void;
};

const LoginForm = ({ onSubmit }: LoginFormProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <FormControl className="w-full" isRequired>
      <FormControlLabel>
        <FormControlLabelText>Email</FormControlLabelText>
      </FormControlLabel>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <Input className="my-1" size="md">
            <InputField
              type="text"
              placeholder="example@gmail.com"
              value={value}
              onChangeText={onChange}
            />
          </Input>
        )}
      />
      {errors.email && (
        <Text className="text-error-500 italic text-sm">
          {errors.email.message}
        </Text>
      )}

      <FormControlLabel>
        <FormControlLabelText>Password</FormControlLabelText>
      </FormControlLabel>
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <Input className="my-1" size="md">
            <InputField
              type={showPassword ? "text" : "password"}
              placeholder="***********"
              value={value}
              onChangeText={onChange}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOffIcon size={20} color="#000" />
              ) : (
                <EyeIcon size={20} color="#000" />
              )}
            </TouchableOpacity>
          </Input>
        )}
      />
      {errors.password && (
        <Text className="text-error-500 italic text-sm">
          {errors.password.message}
        </Text>
      )}
      <Text className="bg-red-100">asakcnascksna</Text>
      <Button className="mt-4" onPress={handleSubmit(onSubmit)}>
        <ButtonText>Login</ButtonText>
      </Button>
    </FormControl>
  );
};

const styles = StyleSheet.create({
  eyeIcon: {
    position: "absolute",
    right: 10,
    top: "50%",
    transform: [{ translateY: -10 }],
  },
});

export default LoginForm;
