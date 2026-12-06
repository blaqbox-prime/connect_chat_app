import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Link } from 'expo-router';

import { useSession } from '../../lib/auth-context';
import { FormControl, FormControlError, FormControlErrorIcon, FormControlErrorText, FormControlLabel, FormControlLabelText } from '@/components/ui/form-control';
import { Input, InputField } from '@/components/ui/input';
import { AlertCircleIcon, ArrowRightIcon, EyeIcon, EyeOffIcon, Icon} from '@/components/ui/icon';
import { Button, ButtonText } from '@/components/ui/button';

export default function SignInScreen() {
  const { signIn } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      await signIn(email.trim(), password);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Sign in failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
    behavior='padding'
      className="flex-1 items-center justify-center bg-background px-4"
    >
      <View className="items-center">
        <View className="w-32 h-32 mb-6 bg-card rounded-full items-center justify-center">
          <Image source={require('../../assets/logo.png')} className="w-20 h-20" />
        </View>
        <View className="w-full max-w-sm space-y-4">
          <Text className="text-5xl font-bold text-white text-center">Welcome back</Text>
          <Text className="text-xl text-gray-400 text-center">Sign in to access your encrypted chats and sync seamlessly across devices</Text>
        </View>
      </View>

    <View className="w-full max-w-sm mt-16">
      {/* Username */}

      <FormControl 
        isDisabled={isSubmitting}
        className="mb-4"
      >
        <FormControlLabel>
          <FormControlLabelText className='font-light'>Email Address</FormControlLabelText>
        </FormControlLabel>

        <Input className="my-1 bg-accent border-0">
          <InputField
            type="text"
            placeholder="someone@gmail.com"
            value={email}
            onChangeText={(text) => setEmail(text)}
          />
        </Input>

      </FormControl>

      {/* Password */}
      <FormControl 
        isRequired
        isDisabled={isSubmitting}
      >
        <View className="flex-row justify-between items-center">
          <FormControlLabel>
          <FormControlLabelText className='font-light'>Password</FormControlLabelText>
        </FormControlLabel>
        <Text className="text-sm text-primary">
          Forgot password?
        </Text>
        </View>

        <Input className="my-1 bg-accent border-0">
          <InputField
            type={showPassword ? "text" : "password"}
            placeholder="********"
            value={password}
            onChangeText={(text) => setPassword(text)}
          />
          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <Icon as={!showPassword ? EyeOffIcon : EyeIcon} />
          </Pressable>
        </Input>
      <FormControlError>
          <FormControlErrorIcon
            as={AlertCircleIcon}
            className="text-destructive"
          />
          <FormControlErrorText className="text-destructive">
            {error}
          </FormControlErrorText>
        </FormControlError>
      </FormControl>
    </View>

    <View className="w-full max-w-sm mt-2">
      <Button className="w-full mt-4 rounded-full py-4" size="lg" onPress={handleSubmit}>
          <ButtonText className="font-medium font-body text-lg">
            Sign In
          </ButtonText>
          <Icon as={ArrowRightIcon} className='text-background'/>
        </Button>
        
        <Text className="text-center text-sm text-muted-foreground mt-4">
          Don't have an account?{' '}
          <Text className="text-primary font-bold hover:underline">
            <Link href="/sign-up">
            Sign up
          </Link></Text>
        </Text>
    </View>

    </KeyboardAvoidingView>
  );
}

