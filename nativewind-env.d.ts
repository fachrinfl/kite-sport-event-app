/// <reference types="nativewind/types" />

import "react-native";

declare module "react-native" {
  interface ViewProps {
    className?: string;
  }
  interface TextProps {
    className?: string;
  }
  interface ImageProps {
    className?: string;
  }
  interface ScrollViewProps {
    className?: string;
    contentContainerClassName?: string;
  }
  interface TextInputProps {
    className?: string;
  }
  interface TouchableOpacityProps {
    className?: string;
  }
  interface TouchableHighlightProps {
    className?: string;
  }
  interface TouchableWithoutFeedbackProps {
    className?: string;
  }
}

declare module "react-native" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface FlatListProps<ItemT = any> {
    className?: string;
    contentContainerClassName?: string;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface SectionListProps<ItemT = any, SectionT = any> {
    className?: string;
    contentContainerClassName?: string;
  }
}

declare module "react-native-safe-area-context" {
  import { ViewProps } from "react-native";
  export interface SafeAreaViewProps extends ViewProps {
    className?: string;
  }
}
