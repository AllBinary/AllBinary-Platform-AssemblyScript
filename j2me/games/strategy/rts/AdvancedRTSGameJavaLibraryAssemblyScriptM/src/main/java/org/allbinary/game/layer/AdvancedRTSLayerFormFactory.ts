/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer
// import org.allbinary.game.input.RTSLayerFormFactory
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.graphics.form.ScrollSelectionForm
// import org.allbinary.graphics.form.item.ItemArraySingletonFactoryInterface

@global export class AdvancedRTSLayerFormFactory extends RTSLayerFormFactory {

    jclassName(): string {
        return "org.allbinary.game.layer.AdvancedRTSLayerFormFactory";
    }
    logUtil: LogUtil | null = null;
    scrollSelectionForm: ScrollSelectionForm | null = null;

    jfields_AdvancedRTSLayerFormFactory(): void {
    this.logUtil = LogUtil.getInstance();
    
    }
    

    jinit_AdvancedRTSLayerFormFactory_2(label: string | null, itemArrayFactoryInterface: ItemArraySingletonFactoryInterface | null): AdvancedRTSLayerFormFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_RTSLayerFormFactory_0();
        this.jfields_AdvancedRTSLayerFormFactory();
        let scrollSelectionForm: ScrollSelectionForm | null = ScrollSelectionForm.getNullScrollSelectionForm(); if (JThrowable.pending !== null) return this;
        do {
            let items: StaticArray<ABCustomItem | null> | null = jnn(itemArrayFactoryInterface).getItems(); if (JThrowable.pending !== null) break;
            { const jt = RTSScrollSelectionFormFactory.getInstance2(label, items); if (JThrowable.pending !== null) break; scrollSelectionForm = jt; }; if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return this;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.CONSTRUCTOR, e); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        this.scrollSelectionForm = scrollSelectionForm;
        return this;
    }
    

    getInstance1(rtsLayer: RTSLayer | null): ScrollSelectionForm | null {
        return this.scrollSelectionForm;
    }
}

