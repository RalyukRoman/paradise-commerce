import { Ionicons }            from '@expo/vector-icons';
import { Tabs }                from 'expo-router';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

const TABS: {
  name: string;
  title: string;
  activeIcon: IoniconName;
  inactiveIcon: IoniconName;
}[] = [
  { name: 'index',     title: 'Головна', activeIcon: 'home',   inactiveIcon: 'home-outline'   },
  { name: 'catalog',   title: 'Каталог', activeIcon: 'grid',   inactiveIcon: 'grid-outline'   },
  { name: 'favorites', title: 'Обране',  activeIcon: 'heart',  inactiveIcon: 'heart-outline'  },
  { name: 'cart',      title: 'Кошик',   activeIcon: 'bag',    inactiveIcon: 'bag-outline'    },
  { name: 'profile',   title: 'Профіль', activeIcon: 'person', inactiveIcon: 'person-outline' },
];

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#111111',
        tabBarInactiveTintColor: '#767676',
        headerTitleAlign: 'center',
      }}
    >
      {TABS.map(({ name, title, activeIcon, inactiveIcon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? activeIcon : inactiveIcon}
                size={size}
                color={typeof color === 'string' ? color : undefined}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
