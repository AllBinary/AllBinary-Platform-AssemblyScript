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
// package org.allbinary.logic.system.hardware.components.linux

@global export class CpuInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.hardware.components.linux.CpuInfo";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CpuInfo.jclinitDone) return;
        const jsaved = JThrowable.take(); CpuInfo.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CpuInfo.jclinitDone = true;
        CpuInfo.jclinit_PROCESSOR(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_VENDORID(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_CPUFAMILY(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_MODEL(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_MODELNAME(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_STEPPING(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_CPUMHZ(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_CACHESIZE(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_FDIVBUG(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_HLTBUG(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_F00FBUG(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_COMABUG(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_FPU(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_FPUEXCEPTION(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_CPUIDLEVEL(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_WP(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_FLAGS(); if (JThrowable.pending !== null) return;
        CpuInfo.jclinit_BOGOMIPS(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_PROCESSOR: CpuInfo | null = null;
    static get PROCESSOR(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_PROCESSOR;
    }
    static set PROCESSOR(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_PROCESSOR = value;
    }
    static jclinit_PROCESSOR(): void {
        CpuInfo.jv_PROCESSOR = new CpuInfo().jinit_CpuInfo_1("processor");
    }
    @lazy static jv_VENDORID: CpuInfo | null = null;
    static get VENDORID(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_VENDORID;
    }
    static set VENDORID(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_VENDORID = value;
    }
    static jclinit_VENDORID(): void {
        CpuInfo.jv_VENDORID = new CpuInfo().jinit_CpuInfo_1("vendor_id");
    }
    @lazy static jv_CPUFAMILY: CpuInfo | null = null;
    static get CPUFAMILY(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_CPUFAMILY;
    }
    static set CPUFAMILY(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_CPUFAMILY = value;
    }
    static jclinit_CPUFAMILY(): void {
        CpuInfo.jv_CPUFAMILY = new CpuInfo().jinit_CpuInfo_1("cpu family");
    }
    @lazy static jv_MODEL: CpuInfo | null = null;
    static get MODEL(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_MODEL;
    }
    static set MODEL(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_MODEL = value;
    }
    static jclinit_MODEL(): void {
        CpuInfo.jv_MODEL = new CpuInfo().jinit_CpuInfo_1("model");
    }
    @lazy static jv_MODELNAME: CpuInfo | null = null;
    static get MODELNAME(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_MODELNAME;
    }
    static set MODELNAME(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_MODELNAME = value;
    }
    static jclinit_MODELNAME(): void {
        CpuInfo.jv_MODELNAME = new CpuInfo().jinit_CpuInfo_1("model name");
    }
    @lazy static jv_STEPPING: CpuInfo | null = null;
    static get STEPPING(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_STEPPING;
    }
    static set STEPPING(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_STEPPING = value;
    }
    static jclinit_STEPPING(): void {
        CpuInfo.jv_STEPPING = new CpuInfo().jinit_CpuInfo_1("stepping");
    }
    @lazy static jv_CPUMHZ: CpuInfo | null = null;
    static get CPUMHZ(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_CPUMHZ;
    }
    static set CPUMHZ(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_CPUMHZ = value;
    }
    static jclinit_CPUMHZ(): void {
        CpuInfo.jv_CPUMHZ = new CpuInfo().jinit_CpuInfo_1("cpu MHz");
    }
    @lazy static jv_CACHESIZE: CpuInfo | null = null;
    static get CACHESIZE(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_CACHESIZE;
    }
    static set CACHESIZE(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_CACHESIZE = value;
    }
    static jclinit_CACHESIZE(): void {
        CpuInfo.jv_CACHESIZE = new CpuInfo().jinit_CpuInfo_1("cache size");
    }
    @lazy static jv_FDIVBUG: CpuInfo | null = null;
    static get FDIVBUG(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_FDIVBUG;
    }
    static set FDIVBUG(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_FDIVBUG = value;
    }
    static jclinit_FDIVBUG(): void {
        CpuInfo.jv_FDIVBUG = new CpuInfo().jinit_CpuInfo_1("fdiv_bug");
    }
    @lazy static jv_HLTBUG: CpuInfo | null = null;
    static get HLTBUG(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_HLTBUG;
    }
    static set HLTBUG(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_HLTBUG = value;
    }
    static jclinit_HLTBUG(): void {
        CpuInfo.jv_HLTBUG = new CpuInfo().jinit_CpuInfo_1("hlt_bug");
    }
    @lazy static jv_F00FBUG: CpuInfo | null = null;
    static get F00FBUG(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_F00FBUG;
    }
    static set F00FBUG(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_F00FBUG = value;
    }
    static jclinit_F00FBUG(): void {
        CpuInfo.jv_F00FBUG = new CpuInfo().jinit_CpuInfo_1("f00f_bug");
    }
    @lazy static jv_COMABUG: CpuInfo | null = null;
    static get COMABUG(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_COMABUG;
    }
    static set COMABUG(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_COMABUG = value;
    }
    static jclinit_COMABUG(): void {
        CpuInfo.jv_COMABUG = new CpuInfo().jinit_CpuInfo_1("coma_bug");
    }
    @lazy static jv_FPU: CpuInfo | null = null;
    static get FPU(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_FPU;
    }
    static set FPU(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_FPU = value;
    }
    static jclinit_FPU(): void {
        CpuInfo.jv_FPU = new CpuInfo().jinit_CpuInfo_1("fpu");
    }
    @lazy static jv_FPUEXCEPTION: CpuInfo | null = null;
    static get FPUEXCEPTION(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_FPUEXCEPTION;
    }
    static set FPUEXCEPTION(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_FPUEXCEPTION = value;
    }
    static jclinit_FPUEXCEPTION(): void {
        CpuInfo.jv_FPUEXCEPTION = new CpuInfo().jinit_CpuInfo_1("fpu_exception");
    }
    @lazy static jv_CPUIDLEVEL: CpuInfo | null = null;
    static get CPUIDLEVEL(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_CPUIDLEVEL;
    }
    static set CPUIDLEVEL(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_CPUIDLEVEL = value;
    }
    static jclinit_CPUIDLEVEL(): void {
        CpuInfo.jv_CPUIDLEVEL = new CpuInfo().jinit_CpuInfo_1("cache size");
    }
    @lazy static jv_WP: CpuInfo | null = null;
    static get WP(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_WP;
    }
    static set WP(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_WP = value;
    }
    static jclinit_WP(): void {
        CpuInfo.jv_WP = new CpuInfo().jinit_CpuInfo_1("yes");
    }
    @lazy static jv_FLAGS: CpuInfo | null = null;
    static get FLAGS(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_FLAGS;
    }
    static set FLAGS(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_FLAGS = value;
    }
    static jclinit_FLAGS(): void {
        CpuInfo.jv_FLAGS = new CpuInfo().jinit_CpuInfo_1("flags");
    }
    @lazy static jv_BOGOMIPS: CpuInfo | null = null;
    static get BOGOMIPS(): CpuInfo | null {
        CpuInfo.jclinit();
        return CpuInfo.jv_BOGOMIPS;
    }
    static set BOGOMIPS(value: CpuInfo | null) {
        CpuInfo.jclinit();
        CpuInfo.jv_BOGOMIPS = value;
    }
    static jclinit_BOGOMIPS(): void {
        CpuInfo.jv_BOGOMIPS = new CpuInfo().jinit_CpuInfo_1("bogomips");
    }
    name: string | null = null;

    jfields_CpuInfo(): void {
    
    }
    

    jinit_CpuInfo_1(name: string | null): CpuInfo {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_CpuInfo();
        this.name = name;
        return this;
    }
    

    toString(): string | null {
        return this.name;
    }
}

