Write-Host " Connecting to MongoDB..." -ForegroundColor Cyan
Write-Host ""
& "C:\Program Files\MongoDB\Server\8.0\bin\mongosh.exe" --eval "
use medivision_profiles;
print(' Database: medivision_profiles');
print(' Collections:');
db.getCollectionNames().forEach(function(coll) { print('  - ' + coll); });
print('');
print(' Patient Profiles Count: ' + db.patient_profiles.countDocuments());
print('');
print(' Latest Patient Profile:');
print('');
var latest = db.patient_profiles.find().sort({createdAt: -1}).limit(1).toArray()[0];
if (latest) {
    print('Email: ' + latest.email);
    print('Name: ' + latest.userName);
    print('Age: ' + latest.personalInfo.age);
    print('Gender: ' + latest.personalInfo.gender);
    print('Upload Date: ' + latest.createdAt);
    print('X-ray Confidence: ' + latest.xrayData.validationResult.confidence + '%');
} else {
    print('No profiles found yet. Upload your first X-ray!');
}
"
