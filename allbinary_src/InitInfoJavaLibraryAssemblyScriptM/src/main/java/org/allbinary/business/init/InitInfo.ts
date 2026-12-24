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
// package org.allbinary.business.init
// import java.util.HashMap
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.communication.log.config.type.LogConfigTypeFactory
// import org.allbinary.logic.communication.log.config.type.LogConfigTypes
// import org.allbinary.logic.io.path.AbPath
// import org.allbinary.logic.java.bool.BooleanUtil
// import org.allbinary.logic.string.StringUtil

@global export class InitInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.business.init.InitInfo";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (InitInfo.jclinitDone) return;
        const jsaved = JThrowable.take(); InitInfo.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        InitInfo.jclinitDone = true;
        InitInfo.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: InitInfo | null = null;
    static get instance(): InitInfo | null {
        InitInfo.jclinit();
        return InitInfo.jv_instance;
    }
    static set instance(value: InitInfo | null) {
        InitInfo.jclinit();
        InitInfo.jv_instance = value;
    }
    static jclinit_instance(): void {
        InitInfo.jv_instance = new InitInfo().jinit_InitInfo_0();
    }
    TESTING: string | null = null;
    MAINPATH: string | null = null;
    TESTHTMLPATH: string | null = null;
    testing: string | null = null;
    mainPath: AbPath | null = null;
    testHtmlPath: AbPath | null = null;
    hasRead: bool = false;

    jfields_InitInfo(): void {
    this.TESTING = "TESTING";
    this.MAINPATH = "MAINPATH";
    this.TESTHTMLPATH = "TESTHTMLPATH";
    this.testing = null;
    this.mainPath = null;
    this.testHtmlPath = null;
    this.hasRead = false;
    }
    

    static getInstance(): InitInfo | null {
        return InitInfo.instance;
    }
    

    jinit_InitInfo_0(): InitInfo {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_InitInfo();
        return this;
    }
    

    set_0(): void {
        if (JThrowable.pending !== null) return;
        do {
            let initInfoEntity: InitInfoEntity | null = new InitInfoEntity().jinit_InitInfoEntity_0(); if (JThrowable.pending !== null) break;
            if (jnn(LogConfigTypes.LOGGING).contains(jnn(LogConfigTypeFactory.getInstance()).PRELOADER)) { if (JThrowable.pending !== null) break;
                PreLogUtil.put("created entity", "InitInfo", "set()"); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            if (!jnn(initInfoEntity).is()) { if (JThrowable.pending !== null) break;
                if (jnn(LogConfigTypes.LOGGING).contains(jnn(LogConfigTypeFactory.getInstance()).PRELOADER)) { if (JThrowable.pending !== null) break;
                    PreLogUtil.put("adding", "InitInfo", "set()"); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                jnn(initInfoEntity).add(); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                if (jnn(LogConfigTypes.LOGGING).contains(jnn(LogConfigTypeFactory.getInstance()).PRELOADER)) { if (JThrowable.pending !== null) break;
                    PreLogUtil.put("update", "InitInfo", "set()"); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                jnn(initInfoEntity).update(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            this.hasRead = false;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            if (LogConfigTypes.LOGGING!.contains(jnp<LogConfigTypeFactory | null>(LogConfigTypeFactory.getInstance()).PRELOADERERROR)) { if (JThrowable.pending !== null) return;
                PreLogUtil.putOE("error", "InitInfo", "set()", e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    set_1(hashMap: JHashMap | null): void {
        if (JThrowable.pending !== null) return;
        do {
            { const jt = changetype<string | null>(jnn(hashMap).get(this.TESTING)); if (JThrowable.pending !== null) break; this.testing = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new AbPath().jinit_AbPath_2(changetype<string | null>(jnn(hashMap).get(this.MAINPATH)), jnn(StringUtil.getInstance()).EMPTY_STRING); if (JThrowable.pending !== null) break; this.mainPath = jt; }; if (JThrowable.pending !== null) break;
            { const jt = new AbPath().jinit_AbPath_2(changetype<string | null>(jnn(hashMap).get(this.TESTHTMLPATH)), jnn(StringUtil.getInstance()).EMPTY_STRING); if (JThrowable.pending !== null) break; this.testHtmlPath = jt; }; if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            if (LogConfigTypes.LOGGING!.contains(jnp<LogConfigTypeFactory | null>(LogConfigTypeFactory.getInstance()).PRELOADERERROR)) { if (JThrowable.pending !== null) return;
                PreLogUtil.putOE("error", "InitInfo", "set()", e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    get(): void {
        if (JThrowable.pending !== null) return;
        do {
            this.testing = null;
            this.mainPath = null;
            this.testHtmlPath = null;
            let initInfoEntity: InitInfoEntity | null = new InitInfoEntity().jinit_InitInfoEntity_0(); if (JThrowable.pending !== null) break;
            jnn(initInfoEntity).get(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            if (LogConfigTypes.LOGGING!.contains(jnp<LogConfigTypeFactory | null>(LogConfigTypeFactory.getInstance()).PRELOADERERROR)) { if (JThrowable.pending !== null) return;
                PreLogUtil.putOE("error", "InitInfo", "set()", e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            return;
        } if (JThrowable.pending !== null) return;
    }
    

    setHasRead(value: bool): void {
        if (JThrowable.pending !== null) return;
        this.hasRead = value;
    }
    

    updateIfNeeded(): void {
        if (JThrowable.pending !== null) return;
        do {
            if (!this.hasRead) {
                this.hasRead = true;
                this.get(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            if (LogConfigTypes.LOGGING!.contains(jnp<LogConfigTypeFactory | null>(LogConfigTypeFactory.getInstance()).PRELOADERERROR)) { if (JThrowable.pending !== null) return;
                PreLogUtil.putOE("error", "InitInfo", "updateIfNeeded()", e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            return;
        } if (JThrowable.pending !== null) return;
    }
    

    isTesting(): bool {
        if (JThrowable.pending !== null) return false;
        do {
            this.updateIfNeeded(); if (JThrowable.pending !== null) break;
            { const jrv = jnn(BooleanUtil.getInstance()).getFromString(this.testing); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            if (LogConfigTypes.LOGGING!.contains(jnp<LogConfigTypeFactory | null>(LogConfigTypeFactory.getInstance()).PRELOADERERROR)) { if (JThrowable.pending !== null) return false;
                PreLogUtil.putOE("error", "InitInfo", "updateIfNeeded()", e); if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getTesting(): string | null {
        if (JThrowable.pending !== null) return null;
        this.updateIfNeeded(); if (JThrowable.pending !== null) return null;
        return this.testing;
    }
    

    getTestHtmlPath(): string | null {
        if (JThrowable.pending !== null) return null;
        this.updateIfNeeded(); if (JThrowable.pending !== null) return null;
        if (this.testHtmlPath != null) {
            return JObject.jtoString(this.testHtmlPath);
        } else {
            return null;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getMainPath(): string | null {
        if (JThrowable.pending !== null) return null;
        this.updateIfNeeded(); if (JThrowable.pending !== null) return null;
        if (this.mainPath != null) {
            return JObject.jtoString(this.mainPath);
        } else {
            return null;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    setTesting(value: string | null): void {
        if (JThrowable.pending !== null) return;
        this.testing = value;
    }
    

    setTestHtmlPath(value: AbPath | null): void {
        if (JThrowable.pending !== null) return;
        this.testHtmlPath = value;
    }
    

    setMainPath(value: AbPath | null): void {
        if (JThrowable.pending !== null) return;
        this.mainPath = value;
    }
    

    isMainPathValid(abPath: AbPath | null): bool {
        return true;
    }
    

    isTestHtmlPathValid(abPath: AbPath | null): bool {
        return true;
    }
    

    isTestingValid(testing: string | null): bool {
        if (JThrowable.pending !== null) return false;
        return jnp<BooleanUtil | null>(BooleanUtil.getInstance()).isStringBoolean(testing);
    }
    

    toHashMap(): JHashMap | null {
        if (JThrowable.pending !== null) return null;
        let hashMap: JHashMap | null = jnp<StdUtil | null>(StdUtil.getInstance()).createHashMap(); if (JThrowable.pending !== null) return null;
        hashMap!.put(this.TESTING, this.getTesting()); if (JThrowable.pending !== null) return null;
        hashMap!.put(this.MAINPATH, this.getMainPath()); if (JThrowable.pending !== null) return null;
        hashMap!.put(this.TESTHTMLPATH, this.getTestHtmlPath()); if (JThrowable.pending !== null) return null;
        return hashMap;
    }
}

