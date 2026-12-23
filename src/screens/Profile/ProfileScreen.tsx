import React, { useState } from "react";
import { Linking, ScrollView, StyleSheet, Alert, Pressable, View } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import {
    CircleUserRound,
    FileText,
    Info,
    Mail,
    ShieldCheck,
    LogOut,
    HandHeart,
    Moon
} from "lucide-react-native";
import Constants from "expo-constants";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../providers/AuthProvider";

import ProfileHeader from "./components/ProfileHeader";
import ProfileMenuItem from "./components/ProfileMenuItem";
import ProfileSection from "./components/ProfileSection";

import { COLORS } from "../../constants/colors";
import { SPACING } from "../../constants/spacing";
import { useNotification } from "../../providers/NotificationProvider";
import ConfirmationSheet from "../../components/Confirmation/ConfirmationSheet";
import { useTheme } from "../../providers/ThemeProvider";
import { useThemedStyles } from "../../providers/ThemeProvider";

export default function ProfileScreen() {
    const [logoutVisible, setLogoutVisible] = useState(false);

    const {
        isAuthenticated,
        session,
        openAuthSheet,
        logout
    } = useAuth();

    const { showSuccess } = useNotification();
    const navigation = useNavigation<any>();
    const { isDark, toggleTheme } = useTheme();
    const styles = useThemedStyles(createStyles);

    const confirmLogout = async () => {
        await logout();
        showSuccess(
            "Logged Out",
            "You've been signed out successfully."
        );
        setLogoutVisible(false);
    };


    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <ProfileHeader
                isLoggedIn={isAuthenticated}
                name={session?.member?.name}
                email={session?.member?.email}
                onLogin={() => openAuthSheet("login")}
            />
            {isAuthenticated && (<ProfileSection title="Account">

                <ProfileMenuItem
                    icon={CircleUserRound}
                    title="Edit Profile"
                    onPress={() =>
                        navigation.navigate("EditProfile")
                    }
                />

                <ProfileMenuItem
                    icon={LogOut}
                    title="Logout"
                    destructive
                    onPress={() => setLogoutVisible(true)}
                />

            </ProfileSection>)}



            <ProfileSection title="App">
                {/* <ProfileMenuItem
                    icon={HandHeart}
                    title="Support Thaalam"
                    onPress={() => {
                        navigation.navigate("Donation");
                    }}
                /> */}
                <ProfileMenuItem
                    icon={Moon}
                    title="Dark mode"
                    switchValue={isDark}
                    onSwitchChange={() => void toggleTheme()}
                />
                <ProfileMenuItem
                    icon={Info}
                    title="Version"
                    value={Constants.expoConfig?.version ?? "1.0.0"}
                />
            </ProfileSection>


            <ProfileSection title="Support">
                <ProfileMenuItem
                    icon={Info}
                    title="About Us"
                    onPress={() => navigation.navigate("About")}
                />

                <ProfileMenuItem
                    icon={Mail}
                    title="Contact Us"
                    onPress={() => navigation.navigate("Contact")}
                />
            </ProfileSection>

            <ProfileSection title="Legal">
                <ProfileMenuItem
                    icon={ShieldCheck}
                    title="Privacy Policy"
                    onPress={() => navigation.navigate("PrivacyPolicy")}
                />

                <ProfileMenuItem
                    icon={FileText}
                    title="Terms & Conditions"
                    onPress={() => navigation.navigate("Terms")}
                />

                <SocialLinks />

            </ProfileSection>

            <ConfirmationSheet
                visible={logoutVisible}
                title="Logout"
                description="Are you sure you want to sign out of your account?"
                confirmText="Logout"
                cancelText="Cancel"
                destructive
                onCancel={() => setLogoutVisible(false)}
                onConfirm={confirmLogout}
            />
        </ScrollView>
    );
}

function SocialLinks() {
    const socialLinks = [
        { name: "Facebook", url: "https://www.facebook.com/Thaalammediaofficiall", icon: "facebook-f" as const, color: "#1877F2" },
        { name: "Instagram", url: "https://www.instagram.com/thaalamradio", icon: "instagram" as const, color: "#E4405F" },
        { name: "X", url: "https://twitter.com/thaalamofficial", icon: "x-twitter" as const, color: "#000000" },
        { name: "YouTube", url: "https://m.youtube.com/@thaalammediaofficial", icon: "youtube" as const, color: "#FF0000" },
    ];

    return (
        <View style={socialStyles.row}>
            {socialLinks.map(({ name, url, icon, color }) => (
                <Pressable
                    key={name}
                    accessibilityRole="link"
                    accessibilityLabel={name}
                    onPress={() => void Linking.openURL(url)}
                    style={({ pressed }) => [socialStyles.button, pressed && socialStyles.pressed]}
                >
                    <FontAwesome6 name={icon} size={18} color={color} />
                </Pressable>
            ))}
        </View>
    );
}

const socialStyles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.md,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.md,
    },
    button: {
        width: 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
        backgroundColor: COLORS.glass,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: COLORS.glassBorder,
    },
    pressed: {
        opacity: 0.7,
    },
});

const createStyles = () => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.surface,
    },

    content: {
        paddingBottom: 120,
    },
});
