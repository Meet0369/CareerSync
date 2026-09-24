$ppt = New-Object -ComObject PowerPoint.Application
try {
    $pptxPath = "C:\Users\vidhi patel\Desktop\CareerSync_TechSprint_Presentation.pptx"
    $pdfPath = "C:\Users\vidhi patel\Desktop\CareerSync_TechSprint_Presentation.pdf"
    
    $pres = $ppt.Presentations.Open($pptxPath, 0, 0, 0)
    Write-Host "Presentation opened successfully! Slides count: $($pres.Slides.Count)"
    
    $pres.SaveAs($pdfPath, 32)
    Write-Host "Successfully exported PDF to Desktop: $pdfPath"
    
    $pres.Close()
}
catch {
    Write-Host "Error: $_"
}
finally {
    $ppt.Quit()
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($ppt) | Out-Null
}
