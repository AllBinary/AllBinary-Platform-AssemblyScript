/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.logic.communication.java.vm.stats

@global export class JvmStatisticsData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.java.vm.stats.JvmStatisticsData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (JvmStatisticsData.jclinitDone) return;
        const jsaved = JThrowable.take(); JvmStatisticsData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        JvmStatisticsData.jclinitDone = true;
        JvmStatisticsData.jclinit_NAME(); if (JThrowable.pending !== null) return;
        JvmStatisticsData.jclinit_TOTAL_MEMORY_BYTES(); if (JThrowable.pending !== null) return;
        JvmStatisticsData.jclinit_TOTAL_MEMORY_KILOBYTES(); if (JThrowable.pending !== null) return;
        JvmStatisticsData.jclinit_TOTAL_MEMORY_MEGABYTES(); if (JThrowable.pending !== null) return;
        JvmStatisticsData.jclinit_FREE_MEMORY_BYTES(); if (JThrowable.pending !== null) return;
        JvmStatisticsData.jclinit_FREE_MEMORY_KILOBYTES(); if (JThrowable.pending !== null) return;
        JvmStatisticsData.jclinit_FREE_MEMORY_MEGABYTES(); if (JThrowable.pending !== null) return;
        JvmStatisticsData.jclinit_MAX_MEMORY_BYTES(); if (JThrowable.pending !== null) return;
        JvmStatisticsData.jclinit_MAX_MEMORY_KILOBYTES(); if (JThrowable.pending !== null) return;
        JvmStatisticsData.jclinit_MAX_MEMORY_MEGABYTES(); if (JThrowable.pending !== null) return;
        JvmStatisticsData.jclinit_NUMBER_OF_THREADS(); if (JThrowable.pending !== null) return;
    }
    @lazy static readonly JVM_STATISTICS: string | null = "JVM_STATISTICS_";
    @lazy static jv_NAME: string | null = null;
    static get NAME(): string | null {
        JvmStatisticsData.jclinit();
        return JvmStatisticsData.jv_NAME;
    }
    static set NAME(value: string | null) {
        JvmStatisticsData.jclinit();
        JvmStatisticsData.jv_NAME = value;
    }
    static jclinit_NAME(): void {
        JvmStatisticsData.jv_NAME = jstr(JvmStatisticsData.JVM_STATISTICS) + jstr("NAME");
    }
    @lazy static jv_TOTAL_MEMORY_BYTES: string | null = null;
    static get TOTAL_MEMORY_BYTES(): string | null {
        JvmStatisticsData.jclinit();
        return JvmStatisticsData.jv_TOTAL_MEMORY_BYTES;
    }
    static set TOTAL_MEMORY_BYTES(value: string | null) {
        JvmStatisticsData.jclinit();
        JvmStatisticsData.jv_TOTAL_MEMORY_BYTES = value;
    }
    static jclinit_TOTAL_MEMORY_BYTES(): void {
        JvmStatisticsData.jv_TOTAL_MEMORY_BYTES = jstr(JvmStatisticsData.JVM_STATISTICS) + jstr("TOTAL_MEMORY_BYTES");
    }
    @lazy static jv_TOTAL_MEMORY_KILOBYTES: string | null = null;
    static get TOTAL_MEMORY_KILOBYTES(): string | null {
        JvmStatisticsData.jclinit();
        return JvmStatisticsData.jv_TOTAL_MEMORY_KILOBYTES;
    }
    static set TOTAL_MEMORY_KILOBYTES(value: string | null) {
        JvmStatisticsData.jclinit();
        JvmStatisticsData.jv_TOTAL_MEMORY_KILOBYTES = value;
    }
    static jclinit_TOTAL_MEMORY_KILOBYTES(): void {
        JvmStatisticsData.jv_TOTAL_MEMORY_KILOBYTES = jstr(JvmStatisticsData.JVM_STATISTICS) + jstr("TOTAL_MEMORY_KILOBYTES");
    }
    @lazy static jv_TOTAL_MEMORY_MEGABYTES: string | null = null;
    static get TOTAL_MEMORY_MEGABYTES(): string | null {
        JvmStatisticsData.jclinit();
        return JvmStatisticsData.jv_TOTAL_MEMORY_MEGABYTES;
    }
    static set TOTAL_MEMORY_MEGABYTES(value: string | null) {
        JvmStatisticsData.jclinit();
        JvmStatisticsData.jv_TOTAL_MEMORY_MEGABYTES = value;
    }
    static jclinit_TOTAL_MEMORY_MEGABYTES(): void {
        JvmStatisticsData.jv_TOTAL_MEMORY_MEGABYTES = jstr(JvmStatisticsData.JVM_STATISTICS) + jstr("TOTAL_MEMORY_MEGABYTES");
    }
    @lazy static jv_FREE_MEMORY_BYTES: string | null = null;
    static get FREE_MEMORY_BYTES(): string | null {
        JvmStatisticsData.jclinit();
        return JvmStatisticsData.jv_FREE_MEMORY_BYTES;
    }
    static set FREE_MEMORY_BYTES(value: string | null) {
        JvmStatisticsData.jclinit();
        JvmStatisticsData.jv_FREE_MEMORY_BYTES = value;
    }
    static jclinit_FREE_MEMORY_BYTES(): void {
        JvmStatisticsData.jv_FREE_MEMORY_BYTES = jstr(JvmStatisticsData.JVM_STATISTICS) + jstr("FREE_MEMORY_BYTES");
    }
    @lazy static jv_FREE_MEMORY_KILOBYTES: string | null = null;
    static get FREE_MEMORY_KILOBYTES(): string | null {
        JvmStatisticsData.jclinit();
        return JvmStatisticsData.jv_FREE_MEMORY_KILOBYTES;
    }
    static set FREE_MEMORY_KILOBYTES(value: string | null) {
        JvmStatisticsData.jclinit();
        JvmStatisticsData.jv_FREE_MEMORY_KILOBYTES = value;
    }
    static jclinit_FREE_MEMORY_KILOBYTES(): void {
        JvmStatisticsData.jv_FREE_MEMORY_KILOBYTES = jstr(JvmStatisticsData.JVM_STATISTICS) + jstr("FREE_MEMORY_KILOBYTES");
    }
    @lazy static jv_FREE_MEMORY_MEGABYTES: string | null = null;
    static get FREE_MEMORY_MEGABYTES(): string | null {
        JvmStatisticsData.jclinit();
        return JvmStatisticsData.jv_FREE_MEMORY_MEGABYTES;
    }
    static set FREE_MEMORY_MEGABYTES(value: string | null) {
        JvmStatisticsData.jclinit();
        JvmStatisticsData.jv_FREE_MEMORY_MEGABYTES = value;
    }
    static jclinit_FREE_MEMORY_MEGABYTES(): void {
        JvmStatisticsData.jv_FREE_MEMORY_MEGABYTES = jstr(JvmStatisticsData.JVM_STATISTICS) + jstr("FREE_MEMORY_MEGABYTES");
    }
    @lazy static jv_MAX_MEMORY_BYTES: string | null = null;
    static get MAX_MEMORY_BYTES(): string | null {
        JvmStatisticsData.jclinit();
        return JvmStatisticsData.jv_MAX_MEMORY_BYTES;
    }
    static set MAX_MEMORY_BYTES(value: string | null) {
        JvmStatisticsData.jclinit();
        JvmStatisticsData.jv_MAX_MEMORY_BYTES = value;
    }
    static jclinit_MAX_MEMORY_BYTES(): void {
        JvmStatisticsData.jv_MAX_MEMORY_BYTES = jstr(JvmStatisticsData.JVM_STATISTICS) + jstr("MAX_MEMORY_BYTES");
    }
    @lazy static jv_MAX_MEMORY_KILOBYTES: string | null = null;
    static get MAX_MEMORY_KILOBYTES(): string | null {
        JvmStatisticsData.jclinit();
        return JvmStatisticsData.jv_MAX_MEMORY_KILOBYTES;
    }
    static set MAX_MEMORY_KILOBYTES(value: string | null) {
        JvmStatisticsData.jclinit();
        JvmStatisticsData.jv_MAX_MEMORY_KILOBYTES = value;
    }
    static jclinit_MAX_MEMORY_KILOBYTES(): void {
        JvmStatisticsData.jv_MAX_MEMORY_KILOBYTES = jstr(JvmStatisticsData.JVM_STATISTICS) + jstr("MAX_MEMORY_KILOBYTES");
    }
    @lazy static jv_MAX_MEMORY_MEGABYTES: string | null = null;
    static get MAX_MEMORY_MEGABYTES(): string | null {
        JvmStatisticsData.jclinit();
        return JvmStatisticsData.jv_MAX_MEMORY_MEGABYTES;
    }
    static set MAX_MEMORY_MEGABYTES(value: string | null) {
        JvmStatisticsData.jclinit();
        JvmStatisticsData.jv_MAX_MEMORY_MEGABYTES = value;
    }
    static jclinit_MAX_MEMORY_MEGABYTES(): void {
        JvmStatisticsData.jv_MAX_MEMORY_MEGABYTES = jstr(JvmStatisticsData.JVM_STATISTICS) + jstr("MAX_MEMORY_MEGABYTES");
    }
    @lazy static jv_NUMBER_OF_THREADS: string | null = null;
    static get NUMBER_OF_THREADS(): string | null {
        JvmStatisticsData.jclinit();
        return JvmStatisticsData.jv_NUMBER_OF_THREADS;
    }
    static set NUMBER_OF_THREADS(value: string | null) {
        JvmStatisticsData.jclinit();
        JvmStatisticsData.jv_NUMBER_OF_THREADS = value;
    }
    static jclinit_NUMBER_OF_THREADS(): void {
        JvmStatisticsData.jv_NUMBER_OF_THREADS = jstr(JvmStatisticsData.JVM_STATISTICS) + jstr("NUMBER_OF_THREADS");
    }
    

    jinit_JvmStatisticsData_0(): JvmStatisticsData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

