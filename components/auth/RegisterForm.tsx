import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import {
  RegisterFormType,
  registerSchema,
} from "@/constants/schemas/auth.schema";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "../ui/form-control";
import { Input, InputField } from "../ui/input";
import { EyeIcon, EyeOffIcon } from "lucide-react-native";

type RegisterFormProps = {
  onSubmit: (data: RegisterFormType) => void;
  isLoading: boolean;
};

export default function RegisterForm({
  onSubmit,
  isLoading,
}: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      password: "",
      confirmPassword: "",
    },
  });

  return (
    <FormControl className="space-y-4 w-full">
      {/* Last name */}
      <View className="flex-row gap-3">
        <View className="w-1/2">
          <FormControlLabel>
            <FormControlLabelText>Họ</FormControlLabelText>
          </FormControlLabel>
          <Controller
            control={control}
            name="lastName"
            render={({ field: { onChange, value } }) => (
              <TextInput
                value={value}
                onChangeText={onChange}
                placeholder="Nguyễn"
                autoCapitalize="none"
                className="bg-white border border-outline-200 px-4 py-3 rounded-xl"
              />
            )}
          />
          {errors.lastName && (
            <Text className="text-red-500 text-sm">
              {errors.lastName.message}
            </Text>
          )}
        </View>

        <View className="flex-1">
          {/* First name */}
          <FormControlLabel>
            <FormControlLabelText>Tên</FormControlLabelText>
          </FormControlLabel>
          <Controller
            control={control}
            name="firstName"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Văn A"
                value={value}
                onChangeText={onChange}
                className="bg-white border border-outline-200 px-4 py-3 rounded-xl"
              />
            )}
          />
          {errors.firstName && (
            <Text className="text-error-500 text-sm">
              {errors.firstName.message}
            </Text>
          )}
        </View>
      </View>
      {/* Email */}
      <FormControlLabel>
        <FormControlLabelText>Email</FormControlLabelText>
      </FormControlLabel>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="example@gmail.com"
            value={value}
            onChangeText={onChange}
            autoCapitalize="none"
            keyboardType="email-address"
            className="bg-white border border-outline-200 px-4 py-3 rounded-xl"
          />
        )}
      />
      {errors.email && (
        <Text className="text-red-500 text-sm">{errors.email.message}</Text>
      )}

      {/* Password */}
      <FormControlLabel>
        <FormControlLabelText>Mật khẩu</FormControlLabelText>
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
        <Text className="text-red-500 text-sm">{errors.password.message}</Text>
      )}

      {/* Confirm password */}
      <FormControlLabel>
        <FormControlLabelText>Xác nhận mật khẩu</FormControlLabelText>
      </FormControlLabel>
      <Controller
        control={control}
        name="confirmPassword"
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
      {errors.confirmPassword && (
        <Text className="text-red-500 text-sm">
          {errors.confirmPassword.message}
        </Text>
      )}

      {/* Submit button */}
      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        disabled={isLoading}
        className="bg-primary-500 py-3 rounded-md mt-4"
      >
        <Text className="text-center text-white font-semibold">
          {isLoading ? "Đang đăng ký..." : "Đăng ký"}
        </Text>
      </TouchableOpacity>
    </FormControl>
  );
}
const styles = StyleSheet.create({
  eyeIcon: {
    position: "absolute",
    right: 10,
    top: "50%",
    transform: [{ translateY: -10 }],
  },
});
