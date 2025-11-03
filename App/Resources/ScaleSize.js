import { getLayoutSize } from "./ResponsiveHelper";

export const ScaleSize = {
  //Spacing
  spacing_minimum: getLayoutSize(1),
  spacing_very_small: getLayoutSize(5),
  spacing_small: getLayoutSize(8),
  spacing_semi_medium: getLayoutSize(15),
  spacing_medium: getLayoutSize(20),
  spacing_semi_large: getLayoutSize(25),
  spacing_large: getLayoutSize(30),
  spacing_very_large: getLayoutSize(50),
  spacing_extra_large: getLayoutSize(70),
  tab_height: getLayoutSize(90),

  //Icons
  very_small_icon: getLayoutSize(13),
  small_icon: getLayoutSize(20),
  medium_icon: getLayoutSize(22),
  large_icon: getLayoutSize(24),
  very_large_icon: getLayoutSize(35),
  extra_large_icon: getLayoutSize(45),
  font_spacing: getLayoutSize(2),

  //BorderRadius
  tiny_border_radius: getLayoutSize(7),
  smallest_border_radius: getLayoutSize(10),
  small_border_radius: getLayoutSize(20),
  semi_medium_radius: getLayoutSize(25),
  medium_border_radius: getLayoutSize(30),
  primary_border_radius: getLayoutSize(40),

  //Images
  very_small_image: getLayoutSize(85),
  small_image: getLayoutSize(100),
  medium_image: getLayoutSize(120),
  semi_medium: getLayoutSize(140),
  large_image: getLayoutSize(200),
  largest_image: getLayoutSize(220),
  tab_icon: getLayoutSize(25),

  //Buttons
  medium_button: getLayoutSize(160),
  searchbar_height: getLayoutSize(40),
  searchbar_width: getLayoutSize(250),
  very_large_button: getLayoutSize(350),
  small_image_height: getLayoutSize(50),
  semi_medium_image_height: getLayoutSize(80),
  medium_image_height: getLayoutSize(100),
  large_image_height: getLayoutSize(150),
};
