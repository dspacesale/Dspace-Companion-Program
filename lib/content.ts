// Phase 3: replace this content provider with Sanity queries; components keep the same data contract.
export const program = { name: 'Companion Program', brand: 'Dspace', tallyFormId: 'WOG65R', email: 'dspace.sale@gmail.com', tagline: 'Không gian cho những ý tưởng mới.' };
export const navigation = [{label:'Chương trình',href:'#about'},{label:'Đồng hành',href:'#offer'},{label:'Không gian',href:'#spaces'},{label:'Cách tham gia',href:'#process'}];
export const venues = [
 {name:'Theater',number:'01',capacity:'Tối đa 60 khách',description:'Những lớp vòm mây và trần tre tạo nên một không gian ấm, tập trung. Phù hợp để bắt đầu những cuộc đối thoại, trình diễn và chia sẻ.',image:'theater',label:'Đối thoại · Trình diễn'},
 {name:'The Ring',number:'02',capacity:'Tối đa 200 khách',description:'Mặt bằng rộng, linh hoạt với vòng sáng ở trung tâm. Một điểm khởi đầu mở cho triển lãm, trải nghiệm tương tác và những cuộc gặp gỡ.',image:'ring',label:'Triển lãm · Kết nối'},
 {name:'Sky Dome',number:'03',capacity:'Tối đa 60 khách',description:'Hơn 1.200 phôi ghế tạo thành một mái vòm xanh. Không gian tĩnh và có chiều sâu dành cho workshop, thử nghiệm và sáng tạo.',image:'dome',label:'Workshop · Thử nghiệm'}
];
export const faqs = [
 {q:'Dspace tài trợ những gì?',a:'Dspace tài trợ địa điểm sự kiện được duyệt và thiết bị tiêu chuẩn đi kèm với sảnh được chọn. Danh mục cụ thể sẽ được xác nhận khi hai bên trao đổi về dự án.'},
 {q:'Có những chi phí nào ngoài phần tài trợ?',a:'Thiết bị, dịch vụ hoặc yêu cầu ngoài gói tiêu chuẩn có thể phát sinh phí, theo thỏa thuận. Hãy ghi rõ nhu cầu trong hồ sơ để Dspace cùng bạn xác định phạm vi từ đầu.'},
 {q:'Ai phụ trách sản xuất và vận hành sự kiện?',a:'Đơn vị tổ chức chủ động chịu trách nhiệm về nội dung sáng tạo, sản xuất, nhân sự, bố trí và vận hành sự kiện. Dspace đồng hành trong phạm vi địa điểm và thiết bị đã thống nhất.'},
 {q:'Tôi có được chọn không gian không?',a:'Bạn có thể đề xuất không gian mong muốn trong hồ sơ. Không gian cuối cùng phụ thuộc vào sự phù hợp của dự án và lịch trống tại Dspace.'},
 {q:'Dspace lựa chọn dự án như thế nào?',a:'Chương trình ưu tiên ý tưởng nguyên bản, sáng tạo, có tương tác và mang đến trải nghiệm đáng nhớ. Tính khả thi và sự phù hợp với không gian cũng sẽ được xem xét.'},
 {q:'Tôi có cần một dự án đã hoàn thiện để đăng ký?',a:'Hãy trình bày rõ ý tưởng, trải nghiệm dành cho người tham dự và kế hoạch thực hiện dự kiến. Portfolio và tài liệu hỗ trợ sẽ giúp Dspace hiểu hơn về hướng sáng tạo của bạn.'}
];
export const applicationCategories = ['Thông tin người đăng ký','Portfolio / nền tảng sáng tạo','Ý tưởng dự án','Điểm khác biệt sáng tạo','Trải nghiệm của người tham dự','Hình thức sự kiện','Thời gian và kế hoạch thực hiện','Không gian mong muốn','Thiết bị và nhu cầu bổ sung','Đề xuất / tài liệu hỗ trợ','Đồng ý xử lý dữ liệu cá nhân'];
// Future Projects / Stories can have their own content provider and routes; intentionally absent in V1.
