/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.platform
// import org.allbinary.logic.StdUtil
// import org.allbinary.util.ABHashtable

@global export class ThreedObjResources extends JObject {

    jclassName(): string {
        return "org.platform.ThreedObjResources";
    }
    @lazy static jv_instance: ThreedObjResources | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): ThreedObjResources | null {
        if (!ThreedObjResources.js_instance) {
            ThreedObjResources.js_instance = true;
            ThreedObjResources.jv_instance = new ThreedObjResources().jinit_ThreedObjResources_0();
        }
        return ThreedObjResources.jv_instance;
    }
    static set instance(value: ThreedObjResources | null) {
        ThreedObjResources.js_instance = true;
        ThreedObjResources.jv_instance = value;
    }
    hashtable: ABHashtable | null = null;

    jfields_ThreedObjResources(): void {
    this.hashtable = StdUtil.getInstance()!.createHashtable();
    }

    jinit_ThreedObjResources_0(): ThreedObjResources {
        super.jinit_JObject_0();
        this.jfields_ThreedObjResources();
        return this;
    }
    

    static getInstance(): ThreedObjResources | null {
        return ThreedObjResources.instance;
    }
    

    get(resourceName: string | null): string | null {
        let resourceName2: string | null = changetype<string | null>(this.hashtable!.get(resourceName)); if (JThrowable.pending !== null) return null;
        if (resourceName2 != null) {
            return resourceName2;
        }
        return resourceName;
    }
}

