/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.thread

@global export class BaseImageLoadingProcessor extends JObject {

    jclassName(): string {
        return "org.allbinary.thread.BaseImageLoadingProcessor";
    }
    @lazy static jv_instance: BaseImageLoadingProcessor | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): BaseImageLoadingProcessor | null {
        if (!BaseImageLoadingProcessor.js_instance) {
            BaseImageLoadingProcessor.js_instance = true;
            BaseImageLoadingProcessor.jv_instance = new BaseImageLoadingProcessor().jinit_BaseImageLoadingProcessor_0();
        }
        return BaseImageLoadingProcessor.jv_instance;
    }
    static set instance(value: BaseImageLoadingProcessor | null) {
        BaseImageLoadingProcessor.js_instance = true;
        BaseImageLoadingProcessor.jv_instance = value;
    }

    jinit_BaseImageLoadingProcessor_0(): BaseImageLoadingProcessor {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): BaseImageLoadingProcessor | null {
        return BaseImageLoadingProcessor.instance;
    }
    

    runTask(): void {
    }
}

