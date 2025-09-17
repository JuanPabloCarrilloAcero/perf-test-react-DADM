import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Dimensions, StyleSheet, Text, View} from 'react-native';

const BOXES = 2000;
const {width} = Dimensions.get('window');

export default function PerformanceTest() {
    const [t, setT] = useState(0);
    const rafRef = useRef<number | null>(null);
    const indices = useMemo(() => Array.from({length: BOXES}, (_, i) => i), []);

    useEffect(() => {
        const tick = () => {
            setT((x) => x + 1);
            rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    return (<View style={styles.screen}>
            <Text style={styles.hud}>t={t} boxes={BOXES}</Text>
            <View style={styles.wrap}>
                {indices.map((i) => {
                    const base = 16 + ((i * 13) % 14);
                    const pulse = 8 * Math.sin((t + i) * 0.07);
                    const size = Math.max(10, base + pulse);
                    const br = size * 0.25;
                    const hue = (i * 7 + t * 3) % 360;

                    return (<View
                            key={i}
                            style={[styles.box, {
                                width: size,
                                height: size,
                                borderRadius: br,
                                backgroundColor: `hsl(${hue} 90% 55%)`,
                                transform: [{rotate: `${(t + i) % 360}deg`}],
                            },]}
                        />);
                })}
            </View>
        </View>);
}

const styles = StyleSheet.create({
    screen: {flex: 1, backgroundColor: '#111'}, hud: {
        position: 'absolute', top: 8, left: 8, zIndex: 10, color: '#0f0', fontFamily: 'System', fontSize: 12,
    }, wrap: {
        flexDirection: 'row', flexWrap: 'wrap',
        width: width,
    }, box: {
        margin: 2,
        shadowColor: '#000',
        shadowOpacity: 0.35,
        shadowOffset: {width: 0, height: 1},
        shadowRadius: 2,
        elevation: 3,
        overflow: 'hidden',
    },
});
