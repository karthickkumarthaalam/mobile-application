
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  CalendarDays,
  RadioTower,
  RefreshCw,
} from "lucide-react-native";

import { COLORS } from "../../../constants/colors";
import { RADIUS, SPACING } from "../../../constants/spacing";
import { ScheduledProgram } from "../../../types/radio";
import { useThemedStyles } from "../../../providers/ThemeProvider";

interface TodayScheduleProps {
  shows: ScheduledProgram[];
  currentProgramId?: number | string;
  isLoading: boolean;
  error?: string;
  onRetry: () => void;
}

const formatTime = (time: string) => time?.slice(0, 5) || "--:--";

const TodaySchedule = ({
  shows,
  currentProgramId,
  isLoading,
  error,
  onRetry,
}: TodayScheduleProps) => {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <CalendarDays size={17} color={COLORS.primary} />
        </View>

        <View style={styles.headerInfo}>
          <Text style={styles.eyebrow}>THAALAM RADIO</Text>
          <Text style={styles.title}>Today's lineup</Text>
        </View>

        {!isLoading && !error && (
          <View style={styles.countBadge}>
            <Text style={styles.count}>
              {String(shows.length).padStart(2, "0")}
            </Text>
            <Text style={styles.countLabel}>SHOWS</Text>
          </View>
        )}
      </View>

      {/* Loading */}
      {isLoading ? (
        <View style={styles.stateContainer}>
          <ActivityIndicator color={COLORS.primary} />
          <Text style={styles.stateText}>
            Loading today's schedule...
          </Text>
        </View>
      ) : error ? (
        /* Error */
        <View>
        </View>
      ) : shows.length === 0 ? (
        /* Empty */
        <View style={styles.stateCard}>
          <RadioTower size={25} color={COLORS.textMuted} />
          <Text style={styles.stateTitle}>
            No programs scheduled
          </Text>
          <Text style={styles.stateText}>
            Check back later for today's broadcasts.
          </Text>
        </View>
      ) : (
        /* Schedule */
        <View style={styles.scheduleList}>
          {shows.map((show, index) => {
            const isCurrent =
              currentProgramId != null &&
              String(show.id) === String(currentProgramId);

            const isLast = index === shows.length - 1;

            return (
              <View
                key={`${show.radioProgramId}-${show.id}-${index}`}
                style={[
                  styles.programRow,
                  isCurrent && styles.currentProgramRow,
                  !isLast && styles.programRowDivider,
                ]}
              >
                <View
                  style={[
                    styles.currentIndicator,
                    isCurrent && styles.currentIndicatorActive,
                  ]}
                />
                <View style={styles.timeColumn}>
                  <Text
                    style={[
                      styles.startTime,
                      isCurrent && styles.currentStartTime,
                    ]}
                  >
                    {formatTime(show.start_time)}
                  </Text>
                  <Text style={styles.endTime}>{formatTime(show.end_time)}</Text>
                </View>
                <View style={styles.timeDivider} />
                <View style={styles.programInfo}>
                  <Text
                    numberOfLines={2}
                    style={[
                      styles.programName,
                      isCurrent && styles.currentProgramName,
                    ]}
                  >
                    {show.category}
                  </Text>
                </View>
                {isCurrent && (
                  <View style={styles.liveBadge}>
                    <View style={styles.liveDot} />
                    <Text style={styles.liveText}>LIVE</Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
};

export default TodaySchedule;

const createStyles = () =>
  StyleSheet.create({
    container: {
      marginTop: SPACING.xxl,
      paddingHorizontal: SPACING.xl,
    },

    // Header
    header: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: SPACING.md,
      gap: SPACING.md,
    },
    headerIcon: {
      width: 36,
      height: 36,
      borderRadius: RADIUS.md,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: COLORS.primarySoft,
    },
    headerInfo: {
      flex: 1,
      gap: 2,
    },
    eyebrow: {
      color: COLORS.textMuted,
      fontFamily: "InclusiveSans-SemiBold",
      fontSize: 9,
      letterSpacing: 1.4,
    },
    title: {
      color: COLORS.text,
      fontFamily: "InclusiveSans-Bold",
      fontSize: 21,
    },
    countBadge: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 5,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
      borderRadius: RADIUS.pill,
      backgroundColor: COLORS.glass,
      borderWidth: 1,
      borderColor: COLORS.glassBorder,
    },
    count: {
      color: COLORS.text,
      fontFamily: "InclusiveSans-Bold",
      fontSize: 15,
    },
    countLabel: {
      color: COLORS.textMuted,
      fontFamily: "InclusiveSans-SemiBold",
      fontSize: 8,
      letterSpacing: 0.8,
    },

    // Schedule list
    scheduleList: {
      overflow: "hidden",
      borderRadius: RADIUS.lg,
      backgroundColor: COLORS.surface,
      borderWidth: 1,
      borderColor: COLORS.glassBorder,
    },
    programRow: {
      minHeight: 74,
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
      gap: SPACING.md,
    },
    currentProgramRow: {
      backgroundColor: COLORS.primarySoft,
    },
    programRowDivider: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: COLORS.glassBorder,
    },
    currentIndicator: {
      width: 3,
      height: 34,
      borderRadius: RADIUS.pill,
      backgroundColor: "transparent",
    },
    currentIndicatorActive: {
      backgroundColor: COLORS.primary,
    },
    timeColumn: {
      width: 47,
      alignItems: "flex-start",
    },
    startTime: {
      color: COLORS.text,
      fontFamily: "InclusiveSans-Bold",
      fontSize: 12,
    },
    currentStartTime: {
      color: COLORS.primary,
    },
    endTime: {
      color: COLORS.textMuted,
      fontFamily: "InclusiveSans-Regular",
      fontSize: 10,
      marginTop: 2,
    },
    timeDivider: {
      width: StyleSheet.hairlineWidth,
      height: 32,
      backgroundColor: COLORS.glassBorder,
    },
    programInfo: {
      flex: 1,
      minWidth: 0,
    },
    programName: {
      color: COLORS.text,
      fontFamily: "InclusiveSans-SemiBold",
      fontSize: 14,
      lineHeight: 19,
    },
    currentProgramName: {
      color: COLORS.primary,
    },

    // Live badge
    liveBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      paddingHorizontal: SPACING.sm,
      paddingVertical: 4,
      borderRadius: RADIUS.pill,
      backgroundColor: COLORS.surface,
    },
    liveDot: {
      width: 6,
      height: 6,
      borderRadius: RADIUS.pill,
      backgroundColor: COLORS.primary,
    },
    liveText: {
      color: COLORS.primary,
      fontFamily: "InclusiveSans-Bold",
      fontSize: 9,
      letterSpacing: 0.6,
    },

    // States
    stateContainer: {
      minHeight: 140,
      alignItems: "center",
      justifyContent: "center",
      gap: SPACING.md,
    },
    stateCard: {
      minHeight: 155,
      alignItems: "center",
      justifyContent: "center",
      padding: SPACING.xl,
      gap: SPACING.sm,
      borderRadius: RADIUS.xl,
      backgroundColor: COLORS.glass,
      borderWidth: 1,
      borderColor: COLORS.glassBorder,
    },
    stateTitle: {
      color: COLORS.text,
      fontFamily: "InclusiveSans-Bold",
      fontSize: 15,
    },
    stateText: {
      color: COLORS.textSecondary,
      fontFamily: "InclusiveSans-Regular",
      fontSize: 12,
      lineHeight: 18,
      textAlign: "center",
    },
    retryButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.sm,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
      marginTop: SPACING.xs,
      borderRadius: RADIUS.pill,
      backgroundColor: COLORS.primarySoft,
    },
    retryText: {
      color: COLORS.primary,
      fontFamily: "InclusiveSans-SemiBold",
      fontSize: 12,
    },
  });
