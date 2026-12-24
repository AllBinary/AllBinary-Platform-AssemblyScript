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
// package org.allbinary.logic.communication.log.config
// import org.allbinary.data.tree.dom.DomSearchHelper
// import org.allbinary.data.tree.dom.document.DomDocumentHelper
// import org.allbinary.data.tree.dom.document.XmlDocumentHelper
// import org.allbinary.globals.PATH_GLOBALS
// import org.allbinary.globals.URLGLOBALS
// import org.allbinary.logic.io.AbFileLocalInputStream
// import org.allbinary.logic.io.file.AbFile
// import org.allbinary.logic.io.path.AbPath
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.w3c.dom.Document
// import org.w3c.dom.Node
// import org.w3c.dom.NodeList

@global export class LoggingInitInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.log.config.LoggingInitInfo";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LoggingInitInfo.jclinitDone) return;
        const jsaved = JThrowable.take(); LoggingInitInfo.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LoggingInitInfo.jclinitDone = true;
        LoggingInitInfo.jclinit_PACKAGE(); if (JThrowable.pending !== null) return;
        LoggingInitInfo.jclinit_logConfigInfoList(); if (JThrowable.pending !== null) return;
        LoggingInitInfo.jclinit_hasRead(); if (JThrowable.pending !== null) return;
    }
    @lazy static readonly INITFILENAME: string | null = "logConfig.xml";
    @lazy static jv_PACKAGE: string | null = null;
    static get PACKAGE(): string | null {
        LoggingInitInfo.jclinit();
        return LoggingInitInfo.jv_PACKAGE;
    }
    static set PACKAGE(value: string | null) {
        LoggingInitInfo.jclinit();
        LoggingInitInfo.jv_PACKAGE = value;
    }
    static jclinit_PACKAGE(): void {
        LoggingInitInfo.jv_PACKAGE = jnp<PATH_GLOBALS | null>(PATH_GLOBALS.getInstance()).INIT_PATH;
    }
    @lazy static jv_logConfigInfoList: BasicArrayList | null = null;
    static get logConfigInfoList(): BasicArrayList | null {
        LoggingInitInfo.jclinit();
        return LoggingInitInfo.jv_logConfigInfoList;
    }
    static set logConfigInfoList(value: BasicArrayList | null) {
        LoggingInitInfo.jclinit();
        LoggingInitInfo.jv_logConfigInfoList = value;
    }
    static jclinit_logConfigInfoList(): void {
        LoggingInitInfo.jv_logConfigInfoList = null;
    }
    @lazy static jv_hasRead: bool = false;
    static get hasRead(): bool {
        LoggingInitInfo.jclinit();
        return LoggingInitInfo.jv_hasRead;
    }
    static set hasRead(value: bool) {
        LoggingInitInfo.jclinit();
        LoggingInitInfo.jv_hasRead = value;
    }
    static jclinit_hasRead(): void {
        LoggingInitInfo.jv_hasRead = false;
    }
    

    jinit_LoggingInitInfo_0(): LoggingInitInfo {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static getDoc(): Document | null {
        if (JThrowable.pending !== null) return null;
        let path: string | null = jstr(URLGLOBALS.getWebappPath()) + jstr(LoggingInitInfo.PACKAGE); if (JThrowable.pending !== null) return null;
        let FILEABPATH: AbPath | null = new AbPath().jinit_AbPath_2(path, LoggingInitInfo.INITFILENAME); if (JThrowable.pending !== null) return null;
        let file: AbFile | null = AbFile.createAbFileFromAbPath(FILEABPATH); if (JThrowable.pending !== null) return null;
        let document: Document | null = DomDocumentHelper.create_1_InputStream(new AbFileLocalInputStream().jinit_AbFileLocalInputStream_1(file)); if (JThrowable.pending !== null) return null;
        return document;
    }
    

    static write(): void {
        if (JThrowable.pending !== null) return;
        do {
            LoggingInitInfo.hasRead = false; if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); return; }
        } if (JThrowable.pending !== null) return;
    }
    

    static read(): void {
        if (JThrowable.pending !== null) return;
        do {
            let document: Document | null = LoggingInitInfo.getDoc(); if (JThrowable.pending !== null) break;
            let logConfigsNodeList: NodeList | null = jnn(document).getElementsByTagName(jnn(LogConfigsData.getInstance()).NAME); if (JThrowable.pending !== null) break;
            let logConfigsNode: Node | null = jnn(logConfigsNodeList).item(0); if (JThrowable.pending !== null) break;
            let logConfigNodeVector: BasicArrayList | null = DomSearchHelper.getAllNodes(jnn(LogConfigData.getInstance()).NAME, jnn(logConfigsNode).getChildNodes()); if (JThrowable.pending !== null) break;
            { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) break; LoggingInitInfo.logConfigInfoList = jt; }; if (JThrowable.pending !== null) break;
            let size: i32 = jnn(logConfigNodeVector).size(); if (JThrowable.pending !== null) break;
            for (let i: i32 = 0; i < size; i++) {
                let node: Node | null = changetype<Node | null>(jnn(logConfigNodeVector).get(i)); if (JThrowable.pending !== null) break;
                let logConfigInfo: LogConfig | null = new LogConfig().jinit_LogConfig_1(node); if (JThrowable.pending !== null) break;
                jnn(LoggingInitInfo.logConfigInfoList).add(logConfigInfo); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); return; }
        } if (JThrowable.pending !== null) return;
    }
    

    static setHasRead(value: bool): void {
        if (JThrowable.pending !== null) return;
        LoggingInitInfo.hasRead = value;
    }
    

    static updateIfNeeded(): void {
        if (JThrowable.pending !== null) return;
        if (!LoggingInitInfo.hasRead) {
            LoggingInitInfo.read(); if (JThrowable.pending !== null) return;
            LoggingInitInfo.hasRead = true;
            if (LoggingInitInfo.logConfigInfoList == null) {
                { JThrowable.raise(new JException().jinit_JException_1("Read Failed")); return; }
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    isValid(): bool {
        do {
            return true;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    static set(logConfigInfoVector: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        LoggingInitInfo.logConfigInfoList = logConfigInfoVector;
    }
    

    static get(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        LoggingInitInfo.updateIfNeeded(); if (JThrowable.pending !== null) return null;
        return LoggingInitInfo.logConfigInfoList;
    }
    

    static getTypeNameList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        LoggingInitInfo.updateIfNeeded(); if (JThrowable.pending !== null) return null;
        let allLogTypeVector: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let size: i32 = LoggingInitInfo.logConfigInfoList!.size(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < size; index++) {
            let logConfigInfo: LogConfig | null = changetype<LogConfig | null>(JArrays.get(LoggingInitInfo.logConfigInfoList!.objectArray, index)); if (JThrowable.pending !== null) return null;
            let logTypeVector: BasicArrayList | null = logConfigInfo!.getTypeVector(); if (JThrowable.pending !== null) return null;
            if (logConfigInfo!.isEnabled()) { if (JThrowable.pending !== null) return null;
                allLogTypeVector!.addAllList(logTypeVector); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return allLogTypeVector;
    }
    

    static getTypeList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        LoggingInitInfo.updateIfNeeded(); if (JThrowable.pending !== null) return null;
        let allLogTypeVector: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let size: i32 = LoggingInitInfo.logConfigInfoList!.size(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < size; index++) {
            let logConfigInfo: LogConfig | null = changetype<LogConfig | null>(JArrays.get(LoggingInitInfo.logConfigInfoList!.objectArray, index)); if (JThrowable.pending !== null) return null;
            let logTypeVector: BasicArrayList | null = logConfigInfo!.getTypeVector(); if (JThrowable.pending !== null) return null;
            if (logConfigInfo!.isEnabled()) { if (JThrowable.pending !== null) return null;
                allLogTypeVector!.addAllList(logTypeVector); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return allLogTypeVector;
    }
    

    getNumberOfLogConfigs(): i32 {
        if (JThrowable.pending !== null) return 0;
        return LoggingInitInfo.logConfigInfoList!.size();
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        do {
            let document: Document | null = LoggingInitInfo.getDoc(); if (JThrowable.pending !== null) break;
            { const jrv = XmlDocumentHelper.toString1(document); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            return "Error";
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

