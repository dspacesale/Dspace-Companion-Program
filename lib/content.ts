// Phase 3: replace this content provider with Sanity queries; components keep the same data contract.
export const program = { name: 'D13', brand: 'Dspace', tallyFormId: 'WOG65R', email: 'dspace.sale@gmail.com', tagline: 'Không gian cho những ý tưởng mới.' };
export const navigation = [{label:'Chương trình',href:'#about'},{label:'Đồng hành',href:'#offer'},{label:'Không gian',href:'#spaces'},{label:'Cách tham gia',href:'#process'}];
export const venues = [
 {name:'Theater',number:'01',capacity:'Tối đa 60 khách',description:'Những lớp vòm mây và trần tre tạo nên một không gian ấm, tập trung. Phù hợp cho tọa đàm, hội họp, kết nối và các hoạt động trải nghiệm.',image:'theater',eventTypes:['Tọa đàm · Hội họp · Kết nối','Workshop · Trải nghiệm','Sự kiện thương hiệu · Triển lãm','Quay phim · Podcast']},
 {name:'The Ring',number:'02',capacity:'Tối đa 200 khách',description:'Mặt bằng rộng, linh hoạt với vòng sáng ở trung tâm. Một điểm khởi đầu mở cho triển lãm, trải nghiệm tương tác và những cuộc gặp gỡ.',image:'ring',eventTypes:['Show · Trình diễn','Workshop · Trải nghiệm','Sự kiện thương hiệu · Triển lãm','Quay phim · Podcast']},
 {name:'Sky Dome',number:'03',capacity:'Tối đa 60 khách',description:'Hơn 1.200 phôi ghế tạo thành một mái vòm xanh. Không gian tĩnh và có chiều sâu dành cho workshop, thử nghiệm và sáng tạo.',image:'dome',eventTypes:['Tọa đàm · Hội họp · Kết nối','Workshop · Trải nghiệm','Sự kiện thương hiệu · Triển lãm','Quay phim · Podcast']}
];
export const faqs = [
 {q:'Dspace tài trợ những gì?',a:'Dspace tài trợ sảnh được duyệt cùng tiện ích, thiết bị sẵn có như chiếu sáng, điều hòa, âm thanh hoặc TV, tùy từng sảnh. Dự án phù hợp có thể được xem xét tài trợ thêm âm thanh, ánh sáng chuyên nghiệp, nội thất và thiết bị sự kiện, thời gian setup hoặc miễn các khoản phí liên quan. Hỗ trợ bổ sung được xét riêng, không tự động bao gồm.'},
 {q:'Có những chi phí nào ngoài phần tài trợ?',a:'Các hạng mục ngoài phạm vi tài trợ đã xác nhận có thể phát sinh chi phí. Dspace và đơn vị tổ chức thống nhất trước sự kiện về hạng mục tài trợ, thời gian sử dụng, các khoản miễn phí và chi phí còn lại. Hãy ghi rõ nhu cầu trong hồ sơ để hai bên xác định phạm vi từ đầu.'},
 {q:'Ai phụ trách sản xuất và vận hành sự kiện?',a:'Đơn vị tổ chức chủ động chịu trách nhiệm về nội dung sáng tạo, sản xuất, nhân sự, bố trí và vận hành sự kiện. Dspace đồng hành trong phạm vi địa điểm và thiết bị đã thống nhất.'},
 {q:'Tôi có được chọn không gian không?',a:'Bạn có thể đề xuất không gian mong muốn trong hồ sơ. Không gian cuối cùng phụ thuộc vào sự phù hợp của dự án và lịch trống tại Dspace.'},
 {q:'Dspace lựa chọn dự án như thế nào?',a:'Chương trình ưu tiên ý tưởng nguyên bản, sáng tạo, có tương tác và mang đến trải nghiệm đáng nhớ. Dspace sàng lọc, đánh giá tính khả thi, trải nghiệm người tham dự và sự phù hợp với chương trình, không gian. Dspace phản hồi trong vòng 45 ngày kể từ khi nhận đề xuất.'},
 {q:'Tôi có cần một dự án đã hoàn thiện để đăng ký?',a:'Hãy trình bày rõ ý tưởng, trải nghiệm dành cho người tham dự và kế hoạch thực hiện dự kiến. Portfolio và tài liệu hỗ trợ sẽ giúp Dspace hiểu hơn về hướng sáng tạo của bạn.'}
];
export const applicationCategories = ['Thông tin người đăng ký','Portfolio / nền tảng sáng tạo','Ý tưởng dự án','Điểm khác biệt sáng tạo','Trải nghiệm của người tham dự','Hình thức sự kiện','Thời gian và kế hoạch thực hiện','Không gian mong muốn','Thiết bị và nhu cầu bổ sung','Đề xuất / tài liệu hỗ trợ','Đồng ý xử lý dữ liệu cá nhân'];
// Future Projects / Stories can have their own content provider and routes; intentionally absent in V1.
