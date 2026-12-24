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
// package org.allbinary.graphics.form
// import org.allbinary.canvas.Processor

@global export class HorizontalFormProcessor extends Processor {

    jclassName(): string {
        return "org.allbinary.graphics.form.HorizontalFormProcessor";
    }
    scrollCurrentSelectionForm: ScrollCurrentSelectionForm | null = null;

    jfields_HorizontalFormProcessor(): void {
    
    }
    

    jinit_HorizontalFormProcessor_1(scrollCurrentSelectionForm: ScrollCurrentSelectionForm | null): HorizontalFormProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_Processor_0();
        this.jfields_HorizontalFormProcessor();
        this.scrollCurrentSelectionForm = scrollCurrentSelectionForm;
        return this;
    }
    

    process(): void {
        if (JThrowable.pending !== null) return;
        this.scrollCurrentSelectionForm!.processHorizontalForm(); if (JThrowable.pending !== null) return;
        { const jo = this.scrollCurrentSelectionForm; const jt = Processor.getInstance(); if (JThrowable.pending !== null) return; jo!.processor = jt; }; if (JThrowable.pending !== null) return;
    }
}

