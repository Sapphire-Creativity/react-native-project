import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const SignUp = () => {
    return (
        <View>
            <Text>sign-up</Text>
            <Link href="/(auth)/sign-in"> Sign In Account </Link>

        </View>
    )
}

export default SignUp