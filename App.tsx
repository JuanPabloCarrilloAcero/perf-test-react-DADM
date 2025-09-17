import React from 'react';
import {SafeAreaView} from 'react-native';
import PerformanceTest from './src/PerformanceTest';

export default function App() {
    return (<SafeAreaView style={{flex: 1}}>
            <PerformanceTest/>
        </SafeAreaView>);
}
