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
// package org.allbinary.business.context.modules.storefronts
// import java.util.HashMap
// import org.allbinary.business.context.modules.storefront.StoreFrontData
// import org.allbinary.business.entry.EntryData
// import org.allbinary.business.user.UserData
// import org.allbinary.logic.string.tokens.Tokenizer
// import org.allbinary.string.CommonSeps
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.globals.URLGLOBALS

@global export class BasicStoreFront extends JObject implements BasicStoreFrontInterface {

    jclassName(): string {
        return "org.allbinary.business.context.modules.storefronts.BasicStoreFront";
    }
    name: string | null = null;
    userName: string | null = null;
    basketName: string | null = null;
    homeHostName: string | null = null;
    homeHostNamePath: string | null = null;
    hostName: string | null = null;
    hostNamePath: string | null = null;
    testHomeHostName: string | null = null;
    testHomeHostNamePath: string | null = null;
    testHostName: string | null = null;
    testHostNamePath: string | null = null;
    imagePath: string | null = null;
    staticPath: string | null = null;
    categoryPath: string | null = null;
    inventoryControl: string | null = null;
    subStores: string | null = null;
    tagLocation: string | null = null;
    packageLocation: string | null = null;
    ftp: string | null = null;
    ftpPath: string | null = null;
    ftpUserName: string | null = null;
    ftpPassword: string | null = null;
    testFtp: string | null = null;
    testFtpPath: string | null = null;
    testFtpUserName: string | null = null;
    testFtpPassword: string | null = null;
    timeCreated: string | null = null;
    lastModified: string | null = null;

    jfields_BasicStoreFront(): void {
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    }
    

    jinit_BasicStoreFront_0(): BasicStoreFront {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BasicStoreFront();
        return this;
    }
    

    jinit_BasicStoreFront_1(storeHashMap: JHashMap | null): BasicStoreFront {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BasicStoreFront();
        let storeFrontData: StoreFrontData | null = StoreFrontData.getInstance(); if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.NAME)); if (JThrowable.pending !== null) return this; this.name = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(UserData.USERNAME)); if (JThrowable.pending !== null) return this; this.userName = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.NAME)); if (JThrowable.pending !== null) return this; this.basketName = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.HOMEHOSTNAME)); if (JThrowable.pending !== null) return this; this.homeHostName = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.HOMEHOSTNAMEPATH)); if (JThrowable.pending !== null) return this; this.homeHostNamePath = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.HOSTNAME)); if (JThrowable.pending !== null) return this; this.hostName = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.HOSTNAMEPATH)); if (JThrowable.pending !== null) return this; this.hostNamePath = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.TESTHOMEHOSTNAME)); if (JThrowable.pending !== null) return this; this.testHomeHostName = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.TESTHOMEHOSTNAMEPATH)); if (JThrowable.pending !== null) return this; this.testHomeHostNamePath = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.TESTHOSTNAME)); if (JThrowable.pending !== null) return this; this.testHostName = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.TESTHOSTNAMEPATH)); if (JThrowable.pending !== null) return this; this.testHostNamePath = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.IMAGEPATH)); if (JThrowable.pending !== null) return this; this.imagePath = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.STATICPATH)); if (JThrowable.pending !== null) return this; this.staticPath = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.CATEGORYPATH)); if (JThrowable.pending !== null) return this; this.categoryPath = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.INVENTORYCONTROL)); if (JThrowable.pending !== null) return this; this.inventoryControl = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.SUBSTORES)); if (JThrowable.pending !== null) return this; this.subStores = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.TAGLOCATION)); if (JThrowable.pending !== null) return this; this.tagLocation = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.PACKAGELOCATION)); if (JThrowable.pending !== null) return this; this.packageLocation = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.FTP)); if (JThrowable.pending !== null) return this; this.ftp = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.FTPPATH)); if (JThrowable.pending !== null) return this; this.ftpPath = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.FTPUSERNAME)); if (JThrowable.pending !== null) return this; this.ftpUserName = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.FTPPASSWORD)); if (JThrowable.pending !== null) return this; this.ftpPassword = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.TESTFTP)); if (JThrowable.pending !== null) return this; this.testFtp = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.TESTFTPPATH)); if (JThrowable.pending !== null) return this; this.testFtpPath = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.TESTFTPUSERNAME)); if (JThrowable.pending !== null) return this; this.testFtpUserName = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(storeFrontData!.TESTFTPPASSWORD)); if (JThrowable.pending !== null) return this; this.testFtpPassword = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(jnp<EntryData | null>(EntryData.getInstance()).TIMECREATED)); if (JThrowable.pending !== null) return this; this.timeCreated = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = changetype<string | null>(storeHashMap!.get(jnp<EntryData | null>(EntryData.getInstance()).LASTMODIFIED)); if (JThrowable.pending !== null) return this; this.lastModified = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getTestHtmlPath(): string | null {
        if (JThrowable.pending !== null) return null;
        return jstr(URLGLOBALS.getTestHtmlPath()) + jstr(this.getCurrentHostNamePath());
    }
    

    getCurrentHostName(): string | null {
        if (JThrowable.pending !== null) return null;
        let location: string | null = null;
        if (URLGLOBALS.isTestingMode()) { if (JThrowable.pending !== null) return null;
            { const jt = this.getTestHostName(); if (JThrowable.pending !== null) return null; location = jt; }; if (JThrowable.pending !== null) return null;
        } else { if (JThrowable.pending !== null) return null;
            { const jt = this.getHostName(); if (JThrowable.pending !== null) return null; location = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return location;
    }
    

    getCurrentHostNamePath(): string | null {
        if (JThrowable.pending !== null) return null;
        let location: string | null = null;
        if (URLGLOBALS.isTestingMode()) { if (JThrowable.pending !== null) return null;
            { const jt = this.getTestHostNamePath(); if (JThrowable.pending !== null) return null; location = jt; }; if (JThrowable.pending !== null) return null;
        } else { if (JThrowable.pending !== null) return null;
            { const jt = this.getHostNamePath(); if (JThrowable.pending !== null) return null; location = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return location;
    }
    

    getCurrentHomeHostName(): string | null {
        if (JThrowable.pending !== null) return null;
        let location: string | null = null;
        if (URLGLOBALS.isTestingMode()) { if (JThrowable.pending !== null) return null;
            { const jt = this.getTestHomeHostName(); if (JThrowable.pending !== null) return null; location = jt; }; if (JThrowable.pending !== null) return null;
        } else { if (JThrowable.pending !== null) return null;
            { const jt = this.getHomeHostName(); if (JThrowable.pending !== null) return null; location = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return location;
    }
    

    getCurrentHomeHostNamePath(): string | null {
        if (JThrowable.pending !== null) return null;
        let location: string | null = null;
        if (URLGLOBALS.isTestingMode()) { if (JThrowable.pending !== null) return null;
            { const jt = this.getTestHomeHostNamePath(); if (JThrowable.pending !== null) return null; location = jt; }; if (JThrowable.pending !== null) return null;
        } else { if (JThrowable.pending !== null) return null;
            { const jt = this.getHomeHostNamePath(); if (JThrowable.pending !== null) return null; location = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return location;
    }
    

    getName(): string | null {
        return this.name;
    }
    

    getUserName(): string | null {
        return this.userName;
    }
    

    getBasketName(): string | null {
        return this.basketName;
    }
    

    getHomeHostName(): string | null {
        return this.homeHostName;
    }
    

    getHomeHostNamePath(): string | null {
        return this.homeHostNamePath;
    }
    

    getHostName(): string | null {
        return this.hostName;
    }
    

    getHostNamePath(): string | null {
        return this.hostNamePath;
    }
    

    getTestHomeHostName(): string | null {
        return this.testHomeHostName;
    }
    

    getTestHomeHostNamePath(): string | null {
        return this.testHomeHostNamePath;
    }
    

    getTestHostName(): string | null {
        return this.testHostName;
    }
    

    getTestHostNamePath(): string | null {
        return this.testHostNamePath;
    }
    

    getStaticPath(): string | null {
        return this.staticPath;
    }
    

    getCategoryPath(): string | null {
        return this.categoryPath;
    }
    

    getInventoryControl(): string | null {
        return this.inventoryControl;
    }
    

    getSubStores(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        do {
            let tokenizer: Tokenizer | null = new Tokenizer().jinit_Tokenizer_1(jnn(CommonSeps.getInstance()).SEMICOLON); if (JThrowable.pending !== null) break;
            let subStoreVector: BasicArrayList | null = jnn(tokenizer).getTokensFromString(this.subStores, new BasicArrayListD().jinit_BasicArrayListD_0()); if (JThrowable.pending !== null) break;
            return subStoreVector;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getTagLocation(): string | null {
        return this.tagLocation;
    }
    

    getPackageLocation(): string | null {
        return this.packageLocation;
    }
    

    getFtp(): string | null {
        return this.ftp;
    }
    

    getFtpUserName(): string | null {
        return this.ftpUserName;
    }
    

    getFtpPassword(): string | null {
        return this.ftpPassword;
    }
    

    getTestFtp(): string | null {
        return this.testFtp;
    }
    

    getTestFtpUserName(): string | null {
        return this.testFtpUserName;
    }
    

    getTestFtpPassword(): string | null {
        return this.testFtpPassword;
    }
    

    getFtpPath(): string | null {
        return this.ftpPath;
    }
    

    getTestFtpPath(): string | null {
        return this.testFtpPath;
    }
    

    getTimeCreated(): string | null {
        return this.timeCreated;
    }
    

    getLastModified(): string | null {
        return this.lastModified;
    }
}

