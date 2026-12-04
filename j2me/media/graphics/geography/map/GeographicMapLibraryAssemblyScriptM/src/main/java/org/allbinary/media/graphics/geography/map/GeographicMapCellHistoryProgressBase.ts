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
// package org.allbinary.media.graphics.geography.map

@global export class GeographicMapCellHistoryProgressBase extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.GeographicMapCellHistoryProgressBase";
    }
    @lazy static jv_instance: GeographicMapCellHistoryProgressBase | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): GeographicMapCellHistoryProgressBase | null {
        if (!GeographicMapCellHistoryProgressBase.js_instance) {
            GeographicMapCellHistoryProgressBase.js_instance = true;
            GeographicMapCellHistoryProgressBase.jv_instance = new GeographicMapCellHistoryProgressBase().jinit_GeographicMapCellHistoryProgressBase_0();
        }
        return GeographicMapCellHistoryProgressBase.jv_instance;
    }
    static set instance(value: GeographicMapCellHistoryProgressBase | null) {
        GeographicMapCellHistoryProgressBase.js_instance = true;
        GeographicMapCellHistoryProgressBase.jv_instance = value;
    }
    

    static getInstance(): GeographicMapCellHistoryProgressBase | null {
        return GeographicMapCellHistoryProgressBase.instance;
    }
    

    jinit_GeographicMapCellHistoryProgressBase_0(): GeographicMapCellHistoryProgressBase {
        super.jinit_JObject_0();
        return this;
    }
    

    init(): void {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    isAnyProgress(): bool {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
}

