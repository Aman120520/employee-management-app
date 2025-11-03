import {
  Image,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { Colors } from "../../Resources/Colors";
import { AppFonts } from "../../Resources/AppFonts";
import { TextFontSize } from "../../Resources/TextFontSize";
import { ScaleSize } from "../../Resources/ScaleSize";
import { Images } from "../../Resources/Images";
import { createShimmerPlaceholder } from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";
import PrimaryDropDown from "../../Components/PrimaryDropDown";
import Header from "../../Components/Header";
import Strings from "../../Resources/Strings";

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const PaySlipScreen = ({ navigation, route }) => {
  const isLoading = true;

  const genderData = [
    { label: "January 2024", value: 1 },
    { label: "February 2024", value: 2 },
    { label: "March 2024", value: 3 },
    { label: "April 2024", value: 4 },
    { label: "May 2024", value: 5 },
    { label: "Jun 2024", value: 6 },
    { label: "July 2024", value: 7 },
    { label: "August 2024", value: 8 },
    { label: "September 2024", value: 9 },
    { label: "October 2024", value: 10 },
    { label: "November 2024", value: 11 },
    { label: "December 2024", value: 12 },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar backgroundColor={Colors.black} barStyle={"light-content"} />
      <ImageBackground
        source={Images.homescreen_bg}
        style={styles.headerContainer}
      >
        <Header title={"Pay Slip"} goBack={() => navigation.goBack()} />
        <ShimmerPlaceholder
          visible={!isLoading}
          shimmerColors={Colors.shimmer}
          style={styles.profileImageContainer}
        >
          <Image source={Images.avatar1} style={styles.profileImage} />
        </ShimmerPlaceholder>

        <ShimmerPlaceholder
          visible={!isLoading}
          shimmerColors={Colors.shimmer}
          style={isLoading && styles.usernameShimmer}
        >
          <Text style={styles.usernameText}>Roi Retulla</Text>
        </ShimmerPlaceholder>
        <ShimmerPlaceholder
          visible={!isLoading}
          shimmerColors={Colors.shimmer}
          style={isLoading && styles.roleTextShimmer}
        >
          <Text style={styles.roleText}>{Strings.hr_management}</Text>
        </ShimmerPlaceholder>
      </ImageBackground>

      <View style={styles.dropdownContainer}>
        <PrimaryDropDown
          data={genderData}
          value={1}
          renderItem={(selectedItem) => selectedItem && selectedItem.label}
          string={"January 2024"}
          onSelect={(selectedItem) => {}}
        />
      </View>

      <View style={styles.footerContainer}>
        <View style={styles.slipContainer}>
          <View style={styles.slipTitleBar}>
            <ShimmerPlaceholder
              visible={!isLoading}
              shimmerColors={Colors.shimmer}
              style={[styles.earningIcon, { borderRadius: isLoading && 100 }]}
            >
              <Image source={Images.earning_icon} style={styles.earningIcon} />
            </ShimmerPlaceholder>
            <ShimmerPlaceholder
              visible={!isLoading}
              shimmerColors={Colors.shimmer}
              style={
                isLoading && {
                  borderRadius: 15,
                  height: ScaleSize.spacing_semi_medium - 4,
                }
              }
            >
              <Text style={styles.slipTitleText}>{Strings.earnings}</Text>
            </ShimmerPlaceholder>
          </View>
          <View>
            <View style={styles.rowBar}>
              <ShimmerPlaceholder
                visible={!isLoading}
                shimmerColors={Colors.shimmer}
                style={
                  isLoading && {
                    borderRadius: 15,
                    height: ScaleSize.spacing_semi_medium - 4,
                    width: "30%",
                  }
                }
              >
                <Text style={styles.detailNameText}>
                  {Strings.basic_salary}
                </Text>
              </ShimmerPlaceholder>
              <ShimmerPlaceholder
                visible={!isLoading}
                shimmerColors={Colors.shimmer}
                style={
                  isLoading && {
                    borderRadius: 15,
                    height: ScaleSize.spacing_semi_medium - 4,
                    width: "40%",
                  }
                }
              >
                <Text style={styles.dataText}>$230.000</Text>
              </ShimmerPlaceholder>
            </View>
            <View style={styles.rowBar}>
              <ShimmerPlaceholder
                visible={!isLoading}
                shimmerColors={Colors.shimmer}
                style={
                  isLoading && {
                    borderRadius: 15,
                    height: ScaleSize.spacing_semi_medium - 4,
                    width: "40%",
                  }
                }
              >
                <Text style={styles.detailNameText}>
                  {Strings.overtime_fee}
                </Text>
              </ShimmerPlaceholder>
              <ShimmerPlaceholder
                visible={!isLoading}
                shimmerColors={Colors.shimmer}
                style={
                  isLoading && {
                    borderRadius: 15,
                    height: ScaleSize.spacing_semi_medium - 4,
                    width: "30%",
                  }
                }
              >
                <Text style={styles.dataText}>$120.000</Text>
              </ShimmerPlaceholder>
            </View>{" "}
            <View style={styles.rowBar}>
              <ShimmerPlaceholder
                visible={!isLoading}
                shimmerColors={Colors.shimmer}
                style={
                  isLoading && {
                    borderRadius: 15,
                    height: ScaleSize.spacing_semi_medium - 4,
                    width: "30%",
                  }
                }
              >
                <Text style={styles.detailNameText}>
                  {Strings.functional_allowance}
                </Text>
              </ShimmerPlaceholder>
              <ShimmerPlaceholder
                visible={!isLoading}
                shimmerColors={Colors.shimmer}
                style={
                  isLoading && {
                    borderRadius: 15,
                    height: ScaleSize.spacing_semi_medium - 4,
                    width: "40%",
                  }
                }
              >
                <Text style={styles.dataText}>$10.000</Text>
              </ShimmerPlaceholder>
            </View>
          </View>
        </View>
        <View style={styles.slipTotalRowBar}>
          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={Colors.shimmer}
            style={
              isLoading && {
                borderRadius: 15,
                height: ScaleSize.spacing_semi_medium - 4,
                width: "40%",
              }
            }
          >
            <Text style={styles.totalTitleText}>{Strings.total_earnings}</Text>
          </ShimmerPlaceholder>
          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={Colors.shimmer}
            style={
              isLoading && {
                borderRadius: 15,
                height: ScaleSize.spacing_semi_medium - 4,
                width: "30%",
              }
            }
          >
            <Text style={styles.totalDataText}>$360.000</Text>
          </ShimmerPlaceholder>
        </View>
        <View style={styles.slipContainer}>
          <View style={styles.slipTitleBar}>
            <ShimmerPlaceholder
              visible={!isLoading}
              shimmerColors={Colors.shimmer}
              style={[styles.earningIcon, { borderRadius: isLoading && 100 }]}
            >
              <Image
                source={Images.deducation_icon}
                style={styles.deductionIcon}
              />
            </ShimmerPlaceholder>
            <ShimmerPlaceholder
              visible={!isLoading}
              shimmerColors={Colors.shimmer}
              style={
                isLoading && {
                  borderRadius: 15,
                  height: ScaleSize.spacing_semi_medium - 4,
                }
              }
            >
              <Text style={styles.slipTitleText}>{Strings.deductions}</Text>
            </ShimmerPlaceholder>
          </View>
          <View>
            <View style={styles.rowBar}>
              <ShimmerPlaceholder
                visible={!isLoading}
                shimmerColors={Colors.shimmer}
                style={
                  isLoading && {
                    borderRadius: 15,
                    height: ScaleSize.spacing_semi_medium - 4,
                    width: "30%",
                  }
                }
              >
                <Text style={styles.detailNameText}>{Strings.salary_tax}</Text>
              </ShimmerPlaceholder>
              <ShimmerPlaceholder
                visible={!isLoading}
                shimmerColors={Colors.shimmer}
                style={
                  isLoading && {
                    borderRadius: 15,
                    height: ScaleSize.spacing_semi_medium - 4,
                    width: "40%",
                  }
                }
              >
                <Text style={styles.dataText}>$12</Text>
              </ShimmerPlaceholder>
            </View>
            <View style={styles.rowBar}>
              <ShimmerPlaceholder
                visible={!isLoading}
                shimmerColors={Colors.shimmer}
                style={
                  isLoading && {
                    borderRadius: 15,
                    height: ScaleSize.spacing_semi_medium - 4,
                    width: "40%",
                  }
                }
              >
                <Text style={styles.detailNameText}>{Strings.insurance}</Text>
              </ShimmerPlaceholder>
              <ShimmerPlaceholder
                visible={!isLoading}
                shimmerColors={Colors.shimmer}
                style={
                  isLoading && {
                    borderRadius: 15,
                    height: ScaleSize.spacing_semi_medium - 4,
                    width: "30%",
                  }
                }
              >
                <Text style={styles.dataText}>$240</Text>
              </ShimmerPlaceholder>
            </View>
          </View>
        </View>
        <View style={styles.slipTotalRowBar}>
          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={Colors.shimmer}
            style={
              isLoading && {
                borderRadius: 15,
                height: ScaleSize.spacing_semi_medium - 4,
                width: "40%",
              }
            }
          >
            <Text style={styles.totalTitleText}>
              {Strings.total_deductions}
            </Text>
          </ShimmerPlaceholder>
          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={Colors.shimmer}
            style={
              isLoading && {
                borderRadius: 15,
                height: ScaleSize.spacing_semi_medium - 4,
                width: "30%",
              }
            }
          >
            <Text style={styles.totalDataText}>$252</Text>
          </ShimmerPlaceholder>
        </View>
      </View>
      <View style={{ paddingHorizontal: ScaleSize.spacing_medium }}>
        <TouchableOpacity style={styles.downloadBtn}>
          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={Colors.shimmer}
            style={[styles.downloadIcon, { borderRadius: isLoading && 100 }]}
          >
            <Image
              source={Images.payslip_download_icon}
              style={styles.downloadIcon}
            />
          </ShimmerPlaceholder>
          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={Colors.shimmer}
            style={
              isLoading && {
                borderRadius: 15,
                height: ScaleSize.spacing_semi_medium - 4,
              }
            }
          >
            <Text style={styles.downloadBtnText}>
              {Strings.download_my_payslip}
            </Text>
          </ShimmerPlaceholder>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default PaySlipScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.white,
  },
  headerContainer: {
    height: ScaleSize.spacing_extra_large * 3.2,
    width: "100%",
    resizeMode: "contain",
    padding: ScaleSize.spacing_medium,
    backgroundColor: Colors.black,
    position: "relative",
    alignItems: "center",
  },
  profileImageContainer: {
    height: ScaleSize.large_icon * 1.8,
    width: ScaleSize.large_icon * 1.8,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    marginTop: ScaleSize.spacing_large,
    marginBottom: ScaleSize.spacing_small,
  },
  profileImage: {
    height: ScaleSize.large_icon * 2,
    width: ScaleSize.large_icon * 2,
    resizeMode: "contain",
  },
  roleText: {
    color: Colors.white,
    fontSize: TextFontSize.small_text - 2,
    fontFamily: AppFonts.regular,
  },
  roleTextShimmer: {
    borderRadius: 15,
    height: ScaleSize.spacing_semi_medium - 4,
    width: "40%",
    alignItems: "center",
  },
  usernameText: {
    color: Colors.white,
    fontSize: TextFontSize.small_text - 1,
    fontFamily: AppFonts.semi_bold,
  },
  usernameShimmer: {
    borderRadius: 10,
    height: ScaleSize.spacing_semi_medium - 4,
    width: "50%",
    alignItems: "center",
    marginBottom: ScaleSize.spacing_small,
  },
  dropdownContainer: {
    flex: 1,
    width: "100%",
    paddingHorizontal: ScaleSize.spacing_medium,
    justifyContent: "center",
    alignItems: "center",
    marginTop: ScaleSize.spacing_medium,
  },
  headerBar: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  paySlipsTitle: {
    marginTop: ScaleSize.spacing_small,
    color: Colors.white,
    alignSelf: "center",
    textAlign: "center",
    fontSize: TextFontSize.small_text,
    fontFamily: AppFonts.semi_bold,
  },
  backBtn: {
    position: "absolute",
    left: 0,
    justifyContent: "center",
    padding: ScaleSize.spacing_medium,
    height: ScaleSize.large_icon * 2.8,
    width: ScaleSize.large_icon * 2.8,
  },
  backIcon: {
    position: "absolute",
    left: 0,
    height: "100%",
    width: "100%",
    tintColor: Colors.white,
    resizeMode: "contain",
  },
  footerContainer: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    padding: ScaleSize.spacing_medium,
  },
  slipContainer: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    borderColor: Colors.border,
    borderWidth: 1,
    borderBottomWidth: 2.5,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderRadius: ScaleSize.smallest_border_radius + 5,
    paddingHorizontal: ScaleSize.spacing_semi_medium,
    paddingVertical: ScaleSize.spacing_large,
  },
  slipTotalRowBar: {
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
    borderWidth: 1,
    borderTopWidth: 2.5,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderColor: Colors.border,
    marginBottom: ScaleSize.spacing_medium,
    borderRadius: ScaleSize.smallest_border_radius + 5,
    padding: ScaleSize.spacing_semi_medium,
  },
  slipTitleBar: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  slipTitleText: {
    color: Colors.black,
    fontFamily: AppFonts.semi_bold,
    fontSize: TextFontSize.small_text,
  },
  rowBar: {
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
    marginTop: ScaleSize.spacing_very_small,
    flexDirection: "row",
    borderRadius: ScaleSize.smallest_border_radius,
  },
  earningIcon: {
    marginRight: ScaleSize.spacing_small + 3,
    height: ScaleSize.medium_icon + 5,
    width: ScaleSize.medium_icon + 5,
    resizeMode: "contain",
  },
  deductionIcon: {
    marginRight: ScaleSize.spacing_small + 3,
    height: ScaleSize.medium_icon + 5,
    width: ScaleSize.medium_icon + 5,
    resizeMode: "contain",
  },
  detailNameText: {
    color: Colors.dark_gray,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 2,
  },
  dataText: {
    color: Colors.black,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text,
  },
  totalTitleText: {
    color: Colors.dark_gray,
    fontFamily: AppFonts.semi_bold,
    fontSize: TextFontSize.small_text - 1,
  },
  totalDataText: {
    color: Colors.black,
    fontFamily: AppFonts.semi_bold,
    fontSize: TextFontSize.small_text,
  },
  downloadBtn: {
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    borderRadius: ScaleSize.smallest_border_radius,
    padding: ScaleSize.spacing_semi_medium,
    flexDirection: "row",
    width: "100%",
    marginBottom: ScaleSize.spacing_large * 1.2,
  },
  downloadBtnText: {
    color: Colors.white,
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.small_text,
  },
  downloadIcon: {
    height: ScaleSize.large_icon * 1.2,
    width: ScaleSize.large_icon * 1.2,
    resizeMode: "contain",
    marginRight: ScaleSize.spacing_small,
  },
});
